<?php

namespace App\Mail;

use App\Models\SolicitudContacto;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class SolicitudContactoMail extends Mailable
{
    use Queueable, SerializesModels;

    public SolicitudContacto $solicitud;

    /**
     * Create a new message instance.
     */
    public function __construct(SolicitudContacto $solicitud)
    {
        $this->solicitud = $solicitud;
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        $area = $this->solicitud->area ?: 'Área General';
        return new Envelope(
            subject: "Nueva Consulta de Contacto - Área {$area} [{$this->solicitud->codigo}]",
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.solicitud_contacto',
            with: [
                'solicitud' => $this->solicitud,
            ],
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, \Illuminate\Mail\Mailables\Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}
