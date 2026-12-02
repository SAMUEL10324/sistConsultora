<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class ChatBotController extends Controller
{
    /**
     * Procesa una consulta del visitante hacia el Asistente Virtual de SEJ Consultora.
     */
    public function ask(Request $request): JsonResponse
    {
        $validados = $request->validate([
            'message'          => ['required', 'string', 'max:500'],
            'history'          => ['nullable', 'array', 'max:10'],
            'history.*.role'   => ['nullable', 'string'],
            'history.*.text'   => ['nullable', 'string', 'max:1000'],
        ]);

        $mensaje = trim($validados['message']);
        $historial = $validados['history'] ?? [];
        $apiKey = config('services.gemini.key', env('GEMINI_API_KEY'));

        if (empty($apiKey)) {
            return response()->json([
                'reply' => $this->generarRespuestaFallback($mensaje),
            ], 200);
        }

        try {
            $contents = [];

            foreach (array_slice($historial, -6) as $turno) {
                $textoTurno = trim((string) ($turno['text'] ?? ''));
                if ($textoTurno === '') {
                    continue;
                }

                $rol = ($turno['role'] ?? '') === 'user' ? 'user' : 'model';
                $contents[] = [
                    'role'  => $rol,
                    'parts' => [['text' => $textoTurno]],
                ];
            }

            $contents[] = [
                'role'  => 'user',
                'parts' => [['text' => $mensaje]],
            ];

            $systemInstruction = <<<'PROMPT'
Eres el Asistente Virtual oficial de SEJ Consultora (Seguridad Económica y Jurídica).
Tus especialidades de orientación incluyen:
- Asesoramiento jurídico integral (derecho mercantil, laboral, civil y societario).
- Consultoría contable, impositiva y auditoría fiscal.
- Auditoría de riesgos, compliance y planificación financiera/patrimonial para empresas y particulares.

Reglas estrictas de respuesta:
1. Mantén un tono ejecutivo, profesional, cordial, claro y conciso.
2. Responde siempre en español, en un máximo de 2 a 4 oraciones (usa viñetas cortas solo cuando enumeres servicios o pasos).
3. Nunca inventes precios, aranceles, artículos de leyes específicas ni diagnósticos cerrados.
4. Orienta al visitante según su inquietud y sugiérele agendar una consulta personalizada desde la sección "Contacto y Sedes" para que un profesional senior evalúe su caso puntual.
PROMPT;

            $response = Http::timeout(10)
                ->withHeaders(['Content-Type' => 'application/json'])
                ->post(
                    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={$apiKey}",
                    [
                        'systemInstruction' => [
                            'parts' => [['text' => $systemInstruction]],
                        ],
                        'contents' => $contents,
                        'generationConfig' => [
                            'temperature'     => 0.4,
                            'maxOutputTokens' => 300,
                        ],
                    ]
                );

            if ($response->successful()) {
                $reply = data_get($response->json(), 'candidates.0.content.parts.0.text');

                if (is_string($reply) && trim($reply) !== '') {
                    return response()->json([
                        'reply' => trim($reply),
                    ], 200);
                }
            }
        } catch (\Throwable $e) {
            // Cae de forma transparente al respaldo local
        }

        return response()->json([
            'reply' => $this->generarRespuestaFallback($mensaje),
        ], 200);
    }

    /**
     * Genera una respuesta ejecutiva de respaldo en caso de ausencia de API key o timeout.
     */
    private function generarRespuestaFallback(string $mensaje): string
    {
        $texto = mb_strtolower($mensaje, 'UTF-8');

        if (str_contains($texto, 'servicio') || str_contains($texto, 'ofrecen') || str_contains($texto, 'área') || str_contains($texto, 'area') || str_contains($texto, 'especialidad')) {
            return "En SEJ Consultora brindamos cobertura integral en tres pilares:\n• Seguridad Jurídica: derecho mercantil, societario, laboral y blindaje contractual.\n• Consultoría Económica: auditoría fiscal, planificación impositiva y contable.\n• Dirección Estratégica: gestión de riesgos, compliance y protección patrimonial.\nLe invitamos a visitar «Contacto y Sedes» para agendar una consulta con el especialista indicado.";
        }

        if (str_contains($texto, 'solicito') || str_contains($texto, 'asesoramiento') || str_contains($texto, 'agendar') || str_contains($texto, 'turno') || str_contains($texto, 'cita') || str_contains($texto, 'consulta')) {
            return "Para solicitar asesoramiento, puede completar el formulario en la sección «Contacto y Sedes» indicando el área de su interés y una breve descripción de su caso. Nuestro equipo de admisión derivará su solicitud al profesional senior correspondiente y se comunicará con usted en menos de 24 horas hábiles.";
        }

        if (str_contains($texto, 'empresa') || str_contains($texto, 'particular') || str_contains($texto, 'atienden') || str_contains($texto, 'cliente')) {
            return "Así es, en SEJ Consultora acompañamos tanto a empresas y organizaciones corporativas como a particulares que requieren proteger su patrimonio o resolver situaciones jurídicas y fiscales complejas. Puede iniciar su consulta personalizada desde la pestaña «Contacto y Sedes».";
        }

        if (str_contains($texto, 'horario') || str_contains($texto, 'modalidad') || str_contains($texto, 'atención') || str_contains($texto, 'atencion') || str_contains($texto, 'presencial') || str_contains($texto, 'virtual')) {
            return "Atendemos de lunes a viernes en horario comercial, ofreciendo tanto reuniones presenciales en nuestras sedes operativas como sesiones virtuales ejecutivas para mayor agilidad. Desde «Contacto y Sedes» puede coordinar el día y la modalidad que mejor se adapte a su agenda.";
        }

        if (str_contains($texto, 'sede') || str_contains($texto, 'ubicaci') || str_contains($texto, 'donde') || str_contains($texto, 'dónde') || str_contains($texto, 'direcci') || str_contains($texto, 'teléfono') || str_contains($texto, 'telefono')) {
            return "Contamos con sedes operativas regionales (incluyendo Formosa, Chaco y Santiago del Estero) y atención remota a nivel nacional. En la sección «Contacto y Sedes» encontrará las direcciones, teléfonos directos y correos institucionales de cada jurisdicción.";
        }

        if (str_contains($texto, 'precio') || str_contains($texto, 'costo') || str_contains($texto, 'honorario') || str_contains($texto, 'arancel') || str_contains($texto, 'tarifa')) {
            return "Los honorarios profesionales se determinan a medida según el alcance técnico y la complejidad de cada caso. Le sugerimos solicitar una consulta inicial desde «Contacto y Sedes» para que un socio evalúe su requerimiento y elabore una propuesta formal.";
        }

        return "Gracias por comunicarse con SEJ Consultora. Nuestro equipo de especialistas en seguridad económica y jurídica está a su disposición para analizar su caso con total confidencialidad. Le invitamos a dejarnos su consulta en la sección «Contacto y Sedes» para brindarle una atención personalizada.";
    }
}
