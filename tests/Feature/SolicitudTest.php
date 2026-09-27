<?php

namespace Tests\Feature;

use App\Models\SolicitudContacto;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class SolicitudTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        config(['database.default' => 'pgsql']);
        config(['database.connections.pgsql.database' => 'sistemaConsultora']);
        DB::purge('pgsql');
        DB::reconnect('pgsql');
    }

    public function test_admision_solicitudes_screen_can_be_rendered(): void
    {
        $user = User::first() ?? User::factory()->create();

        $response = $this
            ->actingAs($user)
            ->get('/dashboard/admision');

        $response->assertOk();
    }

    public function test_solicitud_estado_can_be_updated(): void
    {
        $user = User::first() ?? User::factory()->create();

        $solicitud = SolicitudContacto::first();
        if (! $solicitud) {
            $solicitud = SolicitudContacto::create([
                'nombre' => 'Test',
                'cuit_cuil' => '20-11111111-2',
                'telefono' => '12345678',
                'correo' => 'test@example.com',
                'motivo_consulta' => 'Consulta test',
                'estado' => 'nuevas',
            ]);
        }

        $response = $this
            ->actingAs($user)
            ->patch(route('admision.cambiar_estado', $solicitud->id), [
                'estado' => 'en_revision',
            ]);

        $response->assertSessionHasNoErrors();
        $this->assertDatabaseHas('solicitudes_contacto', [
            'id' => $solicitud->id,
            'estado' => 'en_revision',
        ]);
    }

    public function test_public_contact_form_creates_solicitud(): void
    {
        $response = $this->post(route('contacto.enviar'), [
            'nombre' => 'Cliente Prospecto',
            'apellidos' => 'Prueba',
            'email' => 'prospecto@ejemplo.com',
            'telefono' => '1155554444',
            'cuit' => '30-99999999-9',
            'servicio' => 'Asesoría Impositiva',
            'mensaje' => 'Necesito cotización urgente',
        ]);

        $response->assertSessionHasNoErrors();
        $this->assertDatabaseHas('solicitudes_contacto', [
            'correo' => 'prospecto@ejemplo.com',
            'estado' => 'nuevas',
        ]);
    }

    public function test_solicitud_can_be_converted_to_cliente(): void
    {
        $user = User::first() ?? User::factory()->create();

        $solicitud = SolicitudContacto::create([
            'nombre' => 'Prospecto Convertible',
            'cuit_cuil' => '20-33333333-3',
            'telefono' => '12345678',
            'correo' => 'convertible@example.com',
            'motivo_consulta' => 'Listo para convertir',
            'estado' => 'en_revision',
        ]);

        $response = $this
            ->actingAs($user)
            ->post(route('admision.convertir', $solicitud->id));

        $response->assertSessionHasNoErrors();

        $this->assertDatabaseHas('solicitudes_contacto', [
            'id' => $solicitud->id,
            'estado' => 'convertidas',
        ]);

        $this->assertDatabaseHas('clientes', [
            'cuit' => '20-33333333-3',
            'estado' => 'Activo',
        ]);
    }

    public function test_solicitud_can_be_deleted(): void
    {
        $user = User::first() ?? User::factory()->create();

        $solicitud = SolicitudContacto::create([
            'nombre' => 'Para Eliminar',
            'cuit_cuil' => '20-44444444-4',
            'telefono' => '12345678',
            'correo' => 'eliminar@example.com',
            'motivo_consulta' => 'Descartar consulta',
            'estado' => 'nuevas',
        ]);

        $response = $this
            ->actingAs($user)
            ->delete(route('admision.destroy', $solicitud->id));

        $response->assertSessionHasNoErrors();

        $this->assertDatabaseMissing('solicitudes_contacto', [
            'id' => $solicitud->id,
        ]);
    }
}
