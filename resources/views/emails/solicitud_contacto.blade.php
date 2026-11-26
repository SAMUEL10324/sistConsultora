<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <title>Nueva Consulta de Contacto - Consultora SEJ</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: 'Segoe UI', Arial, Helvetica, sans-serif; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; color: #1e293b;">

    <!-- Contenedor Principal / Background -->
    <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f1f5f9; padding: 40px 15px;">
        <tr>
            <td align="center">
                <!-- Tarjeta del Correo -->
                <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05); border: 1px solid #e2e8f0;">
                    
                    <!-- Encabezado Corporativo -->
                    <tr>
                        <td style="background-color: #1e3a8a; padding: 32px 36px; text-align: center; border-bottom: 4px solid #3b82f6;">
                            <h1 style="margin: 0; color: #ffffff; font-size: 22px; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase;">
                                Consultora SEJ
                            </h1>
                            <p style="margin: 6px 0 0 0; color: #bfdbfe; font-size: 13px; font-weight: 400; letter-spacing: 0.3px;">
                                Notificación de Solicitud de Contacto Web
                            </p>
                        </td>
                    </tr>

                    <!-- Contenido Central -->
                    <tr>
                        <td style="padding: 36px 36px 28px 36px;">
                            <p style="margin: 0 0 16px 0; font-size: 16px; line-height: 1.6; color: #1e293b; font-weight: 600;">
                                Se ha recibido una nueva solicitud de contacto dirigida a su área.
                            </p>

                            <!-- Recuadro Destacado con Datos -->
                            <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="margin: 20px 0; background-color: #f8fafc; border: 1px solid #cbd5e1; border-left: 4px solid #2563eb; border-radius: 6px;">
                                <tr>
                                    <td style="padding: 20px;">
                                        <p style="margin: 0 0 12px 0; font-size: 13px; color: #334155;">
                                            <strong>Código:</strong> {{ $solicitud->codigo }}
                                        </p>
                                        <p style="margin: 0 0 12px 0; font-size: 13px; color: #334155;">
                                            <strong>Área de Destino:</strong> <span style="background-color: #e0e7ff; color: #3730a3; padding: 2px 8px; border-radius: 4px; font-weight: 600;">{{ $solicitud->area ?: 'Área General' }}</span>
                                        </p>
                                        <p style="margin: 0 0 12px 0; font-size: 13px; color: #334155;">
                                            <strong>Nombre Completo:</strong> {{ $solicitud->nombre_completo }}
                                        </p>
                                        <p style="margin: 0 0 12px 0; font-size: 13px; color: #334155;">
                                            <strong>CUIT / CUIL:</strong> {{ $solicitud->cuit_cuil ?: 'S/D' }}
                                        </p>
                                        <p style="margin: 0 0 12px 0; font-size: 13px; color: #334155;">
                                            <strong>Correo Electrónico:</strong> <a href="mailto:{{ $solicitud->correo }}" style="color: #2563eb; text-decoration: none;">{{ $solicitud->correo }}</a>
                                        </p>
                                        <p style="margin: 0 0 12px 0; font-size: 13px; color: #334155;">
                                            <strong>Teléfono:</strong> {{ $solicitud->telefono ?: 'No informado' }}
                                        </p>
                                        <p style="margin: 0; font-size: 13px; color: #334155;">
                                            <strong>Fecha de Solicitud:</strong> {{ $solicitud->fecha_solicitud ? $solicitud->fecha_solicitud->format('d/m/Y H:i') : now()->format('d/m/Y H:i') }}
                                        </p>
                                    </td>
                                </tr>
                            </table>

                            <!-- Mensaje del Interesado -->
                            <div style="margin: 24px 0;">
                                <p style="margin: 0 0 8px 0; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: #64748b;">
                                    Motivo de la Consulta
                                </p>
                                <div style="font-size: 14px; line-height: 1.6; color: #1e293b; padding: 14px 18px; background-color: #f1f5f9; border-radius: 6px; border: 1px solid #e2e8f0; white-space: pre-line;">
{{ $solicitud->motivo_consulta }}
                                </div>
                            </div>

                            <p style="margin: 20px 0 0 0; font-size: 13px; line-height: 1.6; color: #64748b;">
                                Puede gestionar esta solicitud ingresando a la Bandeja de Admisión en el panel interno.
                            </p>
                        </td>
                    </tr>

                    <!-- Pie de Página -->
                    <tr>
                        <td style="background-color: #f8fafc; padding: 20px 36px; text-align: center; border-top: 1px solid #e2e8f0;">
                            <p style="margin: 0; font-size: 12px; color: #94a3b8; line-height: 1.5;">
                                Este mensaje fue generado de forma automática por la plataforma de <strong>Consultora SEJ</strong>.
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
