<?php

namespace App\Mail;

use App\Models\SolicitudContacto;
use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class SolicitudEnRevisionMail extends Mailable
{
    use Queueable, SerializesModels;

    public SolicitudContacto $solicitud;

    public ?User $profesional;

    /**
     * Create a new message instance.
     */
    public function __construct(SolicitudContacto $solicitud, ?User $profesional = null)
    {
        $this->solicitud = $solicitud;
        $this->profesional = $profesional;
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        $nombre = $this->solicitud->nombre_completo ?: 'Solicitante';

        return new Envelope(
            subject: "Su consulta está siendo revisada - {$nombre} | Consultora SEJ",
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.solicitud_en_revision',
            with: [
                'solicitud' => $this->solicitud,
                'profesional' => $this->profesional,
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
