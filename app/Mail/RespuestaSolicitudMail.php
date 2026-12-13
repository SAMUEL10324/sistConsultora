<?php

namespace App\Mail;

use App\Models\SolicitudContacto;
use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class RespuestaSolicitudMail extends Mailable
{
    use Queueable, SerializesModels;

    public SolicitudContacto $solicitud;

    public string $asuntoCorreo;

    public string $cuerpoMensaje;

    public ?User $remitente;

    /**
     * Create a new message instance.
     */
    public function __construct(
        SolicitudContacto $solicitud,
        string $asuntoCorreo,
        string $cuerpoMensaje,
        ?User $remitente = null
    ) {
        $this->solicitud = $solicitud;
        $this->asuntoCorreo = $asuntoCorreo;
        $this->cuerpoMensaje = $cuerpoMensaje;
        $this->remitente = $remitente;
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        $replyTo = [];
        if ($this->remitente && ! empty($this->remitente->email)) {
            $nombreRemitente = trim(($this->remitente->name ?? '') . ' ' . ($this->remitente->apellido ?? ''));
            $replyTo[] = new Address($this->remitente->email, $nombreRemitente ?: 'Consultora SEJ');
        }

        return new Envelope(
            subject: $this->asuntoCorreo,
            replyTo: $replyTo,
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.respuesta_solicitud',
            with: [
                'solicitud' => $this->solicitud,
                'asuntoCorreo' => $this->asuntoCorreo,
                'cuerpoMensaje' => $this->cuerpoMensaje,
                'remitente' => $this->remitente,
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
