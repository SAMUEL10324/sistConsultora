<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <title>Recuperación de Contraseña — Consultora SEJ</title>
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
                padding: 28px 20px 32px 20px !important;
            }
            .banner-spacer {
                display: none !important;
                width: 0 !important;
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
                            <p style="margin: 6px 0 0 0; color: #cfd5dd; color: rgba(255, 255, 255, 0.8); font-size: 13px; font-weight: 400; letter-spacing: 0.02em; line-height: 1.4;">
                                Sistema de Gestión Interna y Consultoría
                            </p>
                        </td>
                    </tr>

                    <!-- Cuerpo -->
                    <tr>
                        <td class="email-body" style="padding: 36px 36px 40px 36px; text-align: center;">
                            <h2 style="margin: 0 0 18px 0; font-size: 19px; font-weight: 700; color: #102f56; line-height: 1.4; text-align: center;">
                                Estimado/a {{ trim(($usuario->name ?? 'Usuario') . ' ' . ($usuario->apellido ?? '')) }},
                            </h2>

                            <p style="margin: 0 0 16px 0; font-size: 15px; font-weight: 400; color: #1e293b; line-height: 1.65; text-align: center;">
                                Hemos recibido una solicitud para restablecer la contraseña de acceso a su cuenta en la plataforma de Consultora SEJ.
                            </p>

                            <p style="margin: 0 0 30px 0; font-size: 15px; font-weight: 400; color: #1e293b; line-height: 1.65; text-align: center;">
                                Para definir una nueva contraseña y recuperar su acceso de inmediato, por favor haga clic en el siguiente botón:
                            </p>

                            <!-- Llamado a la Acción -->
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 34px;">
                                <tr>
                                    <td align="center" style="text-align: center;">
                                        <a href="{{ $url }}" target="_blank" class="cta-button" style="display: inline-block; background-color: #102f56; color: #ffffff; text-decoration: none; font-size: 15px; font-weight: 600; letter-spacing: 0.01em; padding: 14px 36px; border-radius: 8px; border-bottom: 2px solid #d4a72c; box-shadow: 0 2px 6px rgba(16, 47, 86, 0.18);">
                                            Restablecer mi Contraseña
                                        </a>
                                    </td>
                                </tr>
                            </table>

                            <!-- Recuadro de Tiempo de Validez -->
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; background-color: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid #102f56; border-radius: 8px; border-collapse: separate; margin-bottom: 16px;">
                                <tr>
                                    <td style="padding: 18px 20px;">
                                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                                            <tr>
                                                <td width="28" valign="top" style="width: 28px; vertical-align: top; padding-top: 1px; color: #102f56; font-size: 17px; line-height: 1.2; text-align: left;">
                                                    &#9201;&#xFE0E;
                                                </td>
                                                <td valign="top" style="vertical-align: top; text-align: center; padding: 0 6px;">
                                                    <p style="margin: 0; font-size: 13.5px; line-height: 1.55; color: #334155;">
                                                        <strong style="color: #102f56; font-weight: 600;">Tiempo de validez:</strong> Este enlace de recuperación es de un solo uso y expirará automáticamente en {{ $tiempoExpiracion }} minutos.
                                                    </p>
                                                </td>
                                                <td width="28" class="banner-spacer" style="width: 28px; font-size: 1px; line-height: 1px;">
                                                    &nbsp;
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>

                            <!-- Aviso de Seguridad -->
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; background-color: #fffbeb; border: 1px solid #fde68a; border-left: 4px solid #d4a72c; border-radius: 8px; border-collapse: separate;">
                                <tr>
                                    <td style="padding: 18px 20px;">
                                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                                            <tr>
                                                <td width="28" valign="top" style="width: 28px; vertical-align: top; padding-top: 1px; color: #b45309; font-size: 17px; line-height: 1.2; text-align: left;">
                                                    &#128737;&#xFE0E;
                                                </td>
                                                <td valign="top" style="vertical-align: top; text-align: center; padding: 0 6px;">
                                                    <p style="margin: 0; font-size: 13.5px; line-height: 1.55; color: #78350f;">
                                                        Si usted no solicitó este cambio de contraseña, desestime este mensaje. Su cuenta y contraseña actual continuarán completamente seguras.
                                                    </p>
                                                </td>
                                                <td width="28" class="banner-spacer" style="width: 28px; font-size: 1px; line-height: 1px;">
                                                    &nbsp;
                                                </td>
                                            </tr>
                                        </table>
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
                            Consultora SEJ &middot; Mensaje automático del Sistema de Gestión Interna
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
