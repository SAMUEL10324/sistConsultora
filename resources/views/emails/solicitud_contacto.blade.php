<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <title>Consultora SEJ — Notificación de Solicitud de Contacto Web</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@600;700&display=swap" rel="stylesheet" />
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
        .cta-button:hover {
            background-color: #163d6f !important;
        }
        @media only screen and (max-width: 620px) {
            .email-wrapper {
                padding: 20px 12px !important;
            }
            .email-header {
                padding: 24px 20px !important;
            }
            .email-body {
                padding: 26px 20px 32px 20px !important;
            }
            .data-card {
                padding: 4px 16px !important;
            }
            .data-key, .data-val {
                display: block !important;
                width: 100% !important;
                text-align: left !important;
            }
            .data-key {
                padding: 10px 0 2px 0 !important;
                font-size: 12px !important;
                border-bottom: none !important;
            }
            .data-val {
                padding: 0 0 10px 0 !important;
                font-size: 14px !important;
            }
            .cta-button {
                display: block !important;
                width: 100% !important;
                text-align: center !important;
                padding: 14px 24px !important;
            }
        }
    </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f5f7fb; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f5f7fb; width: 100%;">
        <tr>
            <td align="center" class="email-wrapper" style="padding: 36px 16px;">
                <!-- Tarjeta Principal -->
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="email-card" style="width: 100%; max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; border-collapse: separate; box-shadow: 0 4px 20px rgba(16, 47, 86, 0.06); overflow: hidden;">
                    <!-- Cabecera -->
                    <tr>
                        <td class="email-header" style="background-color: #102f56; border-bottom: 3px solid #d4a72c; padding: 30px 32px; text-align: center;">
                            <h1 style="margin: 0; color: #ffffff; font-size: 21px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; line-height: 1.3;">
                                CONSULTORA SEJ
                            </h1>
                            <p style="margin: 6px 0 0 0; color: #d3d8e0; color: rgba(255, 255, 255, 0.82); font-size: 13px; font-weight: 400; letter-spacing: 0.02em; line-height: 1.4;">
                                Notificación de Solicitud de Contacto Web
                            </p>
                        </td>
                    </tr>

                    <!-- Cuerpo -->
                    <tr>
                        <td class="email-body" style="padding: 34px 36px 40px 36px; text-align: left;">
                            <!-- Insignia de Estado -->
                            <div style="margin: 0 0 14px 0;">
                                <span style="display: inline-block; background-color: #fef9e7; border: 1px solid #f3d98b; color: #8a6405; font-size: 12px; font-weight: 600; letter-spacing: 0.03em; padding: 4px 12px; border-radius: 999px; line-height: 1.4;">
                                    <span style="display: inline-block; width: 6px; height: 6px; border-radius: 50%; background-color: #d4a72c; vertical-align: middle; margin-right: 6px;"></span>Nueva Solicitud
                                </span>
                            </div>

                            <h2 style="margin: 0 0 24px 0; font-size: 19px; font-weight: 600; color: #102f56; line-height: 1.4;">
                                Se ha recibido una nueva solicitud de contacto dirigida a su área.
                            </h2>

                            <!-- Ficha de Datos de la Solicitud -->
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; background-color: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid #102f56; border-radius: 8px; border-collapse: separate; margin-bottom: 24px;">
                                <tr>
                                    <td class="data-card" style="padding: 6px 22px;">
                                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; border-collapse: collapse;">
                                            <tr>
                                                <td class="data-key" style="padding: 12px 12px 12px 0; font-size: 13px; font-weight: 500; color: #64748b; width: 40%; vertical-align: middle; text-align: left; border-bottom: 1px solid #e2e8f0;">
                                                    Código
                                                </td>
                                                <td class="data-val" style="padding: 12px 0; font-size: 14px; font-weight: 500; color: #1e293b; vertical-align: middle; text-align: right; border-bottom: 1px solid #e2e8f0;">
                                                    <span style="font-family: 'JetBrains Mono', 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace; font-size: 13.5px; font-weight: 700; color: #102f56; letter-spacing: 0.04em;">{{ $solicitud->codigo }}</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td class="data-key" style="padding: 12px 12px 12px 0; font-size: 13px; font-weight: 500; color: #64748b; width: 40%; vertical-align: middle; text-align: left; border-bottom: 1px solid #e2e8f0;">
                                                    Área de Destino
                                                </td>
                                                <td class="data-val" style="padding: 12px 0; font-size: 14px; font-weight: 500; color: #1e293b; vertical-align: middle; text-align: right; border-bottom: 1px solid #e2e8f0;">
                                                    <span style="display: inline-block; background-color: #e8eef6; color: #102f56; border: 1px solid #cbd8ea; font-size: 12px; font-weight: 600; letter-spacing: 0.04em; padding: 3px 10px; border-radius: 999px;">{{ $solicitud->area ?: 'Área General' }}</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td class="data-key" style="padding: 12px 12px 12px 0; font-size: 13px; font-weight: 500; color: #64748b; width: 40%; vertical-align: middle; text-align: left; border-bottom: 1px solid #e2e8f0;">
                                                    Nombre Completo
                                                </td>
                                                <td class="data-val" style="padding: 12px 0; font-size: 14px; font-weight: 500; color: #1e293b; vertical-align: middle; text-align: right; border-bottom: 1px solid #e2e8f0;">
                                                    {{ $solicitud->nombre_completo }}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td class="data-key" style="padding: 12px 12px 12px 0; font-size: 13px; font-weight: 500; color: #64748b; width: 40%; vertical-align: middle; text-align: left; border-bottom: 1px solid #e2e8f0;">
                                                    CUIT / CUIL
                                                </td>
                                                <td class="data-val" style="padding: 12px 0; font-size: 14px; font-weight: 500; color: #1e293b; vertical-align: middle; text-align: right; border-bottom: 1px solid #e2e8f0;">
                                                    {{ $solicitud->cuit_cuil ?: 'S/D' }}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td class="data-key" style="padding: 12px 12px 12px 0; font-size: 13px; font-weight: 500; color: #64748b; width: 40%; vertical-align: middle; text-align: left; border-bottom: 1px solid #e2e8f0;">
                                                    Correo Electrónico
                                                </td>
                                                <td class="data-val" style="padding: 12px 0; font-size: 14px; font-weight: 500; color: #1e293b; vertical-align: middle; text-align: right; border-bottom: 1px solid #e2e8f0;">
                                                    <a href="mailto:{{ $solicitud->correo }}" style="color: #102f56; text-decoration: underline; text-underline-offset: 2px; font-weight: 500;">{{ $solicitud->correo }}</a>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td class="data-key" style="padding: 12px 12px 12px 0; font-size: 13px; font-weight: 500; color: #64748b; width: 40%; vertical-align: middle; text-align: left; border-bottom: 1px solid #e2e8f0;">
                                                    Teléfono
                                                </td>
                                                <td class="data-val" style="padding: 12px 0; font-size: 14px; font-weight: 500; color: #1e293b; vertical-align: middle; text-align: right; border-bottom: 1px solid #e2e8f0;">
                                                    {{ $solicitud->telefono ?: 'No informado' }}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td class="data-key" style="padding: 12px 12px 12px 0; font-size: 13px; font-weight: 500; color: #64748b; width: 40%; vertical-align: middle; text-align: left;">
                                                    Fecha de Solicitud
                                                </td>
                                                <td class="data-val" style="padding: 12px 0; font-size: 14px; font-weight: 500; color: #1e293b; vertical-align: middle; text-align: right;">
                                                    {{ $solicitud->fecha_solicitud ? $solicitud->fecha_solicitud->format('d/m/Y H:i') : now()->format('d/m/Y H:i') }}
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>

                            <!-- Motivo de la Consulta -->
                            <div style="margin-bottom: 28px;">
                                <p style="margin: 0 0 8px 0; font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #64748b; line-height: 1.4;">
                                    MOTIVO DE LA CONSULTA
                                </p>
                                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; border-collapse: separate;">
                                    <tr>
                                        <td style="padding: 16px 18px; font-size: 14.5px; color: #1e293b; line-height: 1.65; word-break: break-word;">
                                            {!! nl2br(e(trim((string) $solicitud->motivo_consulta))) !!}
                                        </td>
                                    </tr>
                                </table>
                            </div>

                            <!-- Acción Directa -->
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                                <tr>
                                    <td align="center" style="text-align: center; padding-top: 4px;">
                                        <p style="margin: 0 0 18px 0; font-size: 14px; color: #64748b; line-height: 1.55;">
                                            Puede gestionar esta solicitud ingresando a la Bandeja de Admisión en el panel interno.
                                        </p>
                                        <a href="{{ route('admision.ver') }}" target="_blank" class="cta-button" style="display: inline-block; background-color: #102f56; color: #ffffff; text-decoration: none; font-size: 15px; font-weight: 600; letter-spacing: 0.01em; padding: 14px 34px; border-radius: 8px; border-bottom: 2px solid #d4a72c; box-shadow: 0 2px 6px rgba(16, 47, 86, 0.18);">
                                            Abrir Bandeja de Admisión
                                        </a>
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
                            Consultora SEJ &middot; Notificación automática del Sistema de Gestión Interna
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
