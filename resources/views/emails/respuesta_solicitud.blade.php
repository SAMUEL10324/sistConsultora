<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <title>{{ $asuntoCorreo }}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <style>
        * {
            box-sizing: border-box;
        }
        html, body {
            margin: 0;
            padding: 0;
            background-color: #f5f7fb;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            color: #1e293b;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
        }
        @media only screen and (max-width: 620px) {
            .email-wrapper {
                padding: 20px 12px !important;
            }
            .email-header {
                padding: 24px 20px !important;
            }
            .email-body {
                padding: 28px 22px 32px 22px !important;
            }
            .message-box {
                padding: 18px 16px !important;
            }
        }
    </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f5f7fb; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f5f7fb; width: 100%;">
        <tr>
            <td align="center" class="email-wrapper" style="padding: 36px 16px;">
                <!-- Tarjeta Principal -->
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; border-collapse: separate; box-shadow: 0 4px 20px rgba(16, 47, 86, 0.06); overflow: hidden;">
                    <!-- Cabecera Institucional -->
                    <tr>
                        <td class="email-header" style="background-color: #102f56; border-bottom: 3px solid #d4a72c; padding: 30px 32px; text-align: center;">
                            <h1 style="margin: 0; color: #ffffff; font-size: 21px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; line-height: 1.3;">
                                CONSULTORA SEJ
                            </h1>
                            <p style="margin: 6px 0 0 0; color: rgba(255, 255, 255, 0.8); font-size: 13px; font-weight: 400; letter-spacing: 0.02em; line-height: 1.4;">
                                Seguridad Económica y Jurídica
                            </p>
                        </td>
                    </tr>

                    <!-- Cuerpo del Correo -->
                    <tr>
                        <td class="email-body" style="padding: 36px 36px 38px 36px; text-align: left;">
                            <span style="display: inline-block; padding: 5px 12px; border-radius: 999px; background-color: #f8fafc; border: 1px solid #cbd5e1; color: #102f56; font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 16px;">
                                Consulta de {{ $solicitud->nombre_completo }}
                            </span>

                            <h2 style="margin: 0 0 18px 0; font-size: 18px; font-weight: 600; color: #102f56; line-height: 1.4;">
                                Estimado/a {{ $solicitud->nombre_completo }},
                            </h2>

                            <!-- Mensaje redactado por el profesional -->
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; background-color: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid #102f56; border-radius: 8px; border-collapse: separate; margin-bottom: 26px;">
                                <tr>
                                    <td class="message-box" style="padding: 22px 24px;">
                                        <div style="margin: 0; font-size: 15px; font-weight: 400; color: #1e293b; line-height: 1.7; white-space: pre-line;">{{ $cuerpoMensaje }}</div>
                                    </td>
                                </tr>
                            </table>

                            <!-- Firma del Profesional -->
                            @php
                                $nombreRemitente = $remitente ? trim(($remitente->name ?? '') . ' ' . ($remitente->apellido ?? '')) : '';
                                $areaRemitente = $remitente?->area?->nombre;
                            @endphp
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; border-top: 1px solid #e2e8f0; padding-top: 18px;">
                                <tr>
                                    <td style="padding-top: 18px;">
                                        <p style="margin: 0 0 4px 0; font-size: 13px; color: #64748b;">
                                            Atentamente,
                                        </p>
                                        <p style="margin: 0 0 3px 0; font-size: 15px; font-weight: 700; color: #102f56;">
                                            {{ $nombreRemitente ?: 'Equipo Profesional de Consultora SEJ' }}
                                        </p>
                                        @if(!empty($areaRemitente))
                                            <p style="margin: 0 0 6px 0; font-size: 12.5px; font-weight: 600; color: #b5811c;">
                                                {{ $areaRemitente }} &middot; Consultora SEJ
                                            </p>
                                        @endif
                                        @if($remitente && (!empty($remitente->email) || !empty($remitente->telefono)))
                                            <p style="margin: 0; font-size: 12.5px; color: #64748b; line-height: 1.5;">
                                                @if(!empty($remitente->email))
                                                    <a href="mailto:{{ $remitente->email }}" style="color: #102f56; text-decoration: none; font-weight: 500;">{{ $remitente->email }}</a>
                                                @endif
                                                @if(!empty($remitente->email) && !empty($remitente->telefono))
                                                    &nbsp;&middot;&nbsp;
                                                @endif
                                                @if(!empty($remitente->telefono))
                                                    <span>{{ $remitente->telefono }}</span>
                                                @endif
                                            </p>
                                        @endif
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                </table>

                <!-- Pie de Página -->
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; max-width: 600px; margin: 20px auto 0 auto;">
                    <tr>
                        <td align="center" style="text-align: center; font-size: 12px; color: #64748b; line-height: 1.5;">
                            Consultora SEJ &middot; Puede responder directamente a este correo para continuar la conversación.
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
