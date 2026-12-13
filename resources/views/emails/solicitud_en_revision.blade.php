<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <title>Solicitud en Revisión — Consultora SEJ</title>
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
            .summary-card {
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

                    <!-- Cuerpo del Mensaje -->
                    <tr>
                        <td class="email-body" style="padding: 36px 36px 38px 36px; text-align: left;">
                            <span style="display: inline-block; padding: 5px 12px; border-radius: 999px; background-color: #eff6ff; border: 1px solid #bfdbfe; color: #1d4ed8; font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 16px;">
                                Solicitud en Revisión
                            </span>

                            <h2 style="margin: 0 0 14px 0; font-size: 18px; font-weight: 600; color: #102f56; line-height: 1.4;">
                                Estimado/a {{ $solicitud->nombre_completo }},
                            </h2>

                            <p style="margin: 0 0 16px 0; font-size: 15px; font-weight: 400; color: #1e293b; line-height: 1.65;">
                                Le informamos que su solicitud de consulta <strong>({{ $solicitud->codigo }})</strong> ya está siendo revisada por un profesional de nuestro equipo.
                            </p>

                            <p style="margin: 0 0 26px 0; font-size: 15px; font-weight: 400; color: #334155; line-height: 1.65;">
                                En breve nos comunicaremos con usted a través de su <strong>correo electrónico</strong> o <strong>número de teléfono</strong> registrados para continuar con su asesoramiento.
                            </p>

                            <!-- Tarjeta Resumen de la Solicitud -->
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; background-color: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid #102f56; border-radius: 8px; border-collapse: separate; margin-bottom: 24px;">
                                <tr>
                                    <td class="summary-card" style="padding: 20px 24px;">
                                        <p style="margin: 0 0 12px 0; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #64748b;">
                                            Resumen de su consulta
                                        </p>

                                        <p style="margin: 0 0 8px 0; font-size: 13.5px; color: #334155; line-height: 1.5;">
                                            <strong style="color: #102f56;">Código de seguimiento:</strong> {{ $solicitud->codigo }}
                                        </p>
                                        <p style="margin: 0 0 8px 0; font-size: 13.5px; color: #334155; line-height: 1.5;">
                                            <strong style="color: #102f56;">Estado actual:</strong> En Revisión
                                        </p>
                                        <p style="margin: 0 0 8px 0; font-size: 13.5px; color: #334155; line-height: 1.5;">
                                            <strong style="color: #102f56;">Fecha de ingreso:</strong> {{ $solicitud->fecha_solicitud ? $solicitud->fecha_solicitud->format('d/m/Y H:i') : now()->format('d/m/Y H:i') }}
                                        </p>
                                        <p style="margin: 0 0 8px 0; font-size: 13.5px; color: #334155; line-height: 1.5;">
                                            <strong style="color: #102f56;">Correo de contacto:</strong> {{ $solicitud->correo }}
                                        </p>
                                        @if(!empty($solicitud->telefono))
                                            <p style="margin: 0; font-size: 13.5px; color: #334155; line-height: 1.5;">
                                                <strong style="color: #102f56;">Teléfono de contacto:</strong> {{ $solicitud->telefono }}
                                            </p>
                                        @endif
                                    </td>
                                </tr>
                            </table>

                            <!-- Nota de Contacto -->
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; background-color: #fffbeb; border: 1px solid #fde68a; border-left: 4px solid #d4a72c; border-radius: 6px; border-collapse: separate;">
                                <tr>
                                    <td style="padding: 14px 16px;">
                                        <p style="margin: 0; font-size: 13.5px; line-height: 1.55; color: #78350f;">
                                            Agradecemos su confianza en <strong>Consultora SEJ</strong>. Por favor, manténgase atento/a a su correo electrónico y teléfono en las próximas horas.
                                        </p>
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
                            Consultora SEJ &middot; Este es un mensaje automático de notificación sobre el estado de su consulta.
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
