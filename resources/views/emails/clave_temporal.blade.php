<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <title>Bienvenido a Consultora SEJ — Credenciales de Acceso</title>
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
        .user-email a {
            color: #1e293b !important;
            text-decoration: none !important;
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
            .credentials-card {
                padding: 18px 16px !important;
            }
            .password-value {
                font-size: 19px !important;
                letter-spacing: 0.1em !important;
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
                        <td class="email-body" style="padding: 36px 36px 40px 36px; text-align: left;">
                            <h2 style="margin: 0 0 14px 0; font-size: 18px; font-weight: 600; color: #102f56; line-height: 1.4;">
                                Estimado/a {{ trim(($usuario->name ?? '') . ' ' . ($usuario->apellido ?? '')) }},
                            </h2>
                            <p style="margin: 0 0 28px 0; font-size: 15px; font-weight: 400; color: #1e293b; line-height: 1.65;">
                                Le informamos formalmente que su cuenta de especialista interno ha sido creada con éxito en la plataforma de Consultora SEJ. A partir de este momento, tiene acceso asignado a las herramientas del sistema.
                            </p>

                            <!-- Tarjeta de Credenciales -->
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; background-color: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid #102f56; border-radius: 8px; border-collapse: separate; margin-bottom: 24px;">
                                <tr>
                                    <td class="credentials-card" style="padding: 22px 24px;">
                                        <p style="margin: 0 0 12px 0; font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #64748b; line-height: 1.4;">
                                            SU CONTRASEÑA TEMPORAL DE ACCESO
                                        </p>

                                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; border-collapse: separate; margin-bottom: 14px;">
                                            <tr>
                                                <td align="center" style="padding: 14px 18px; text-align: center;">
                                                    <span class="password-value" style="font-family: 'JetBrains Mono', 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace; font-size: 22px; font-weight: 700; letter-spacing: 0.14em; color: #102f56; user-select: all;">{{ $claveTemporal }}</span>
                                                </td>
                                            </tr>
                                        </table>

                                        <p style="margin: 0; font-size: 13.5px; color: #64748b; line-height: 1.5;">
                                            <strong style="font-weight: 500; color: #64748b;">Usuario / Correo:</strong>
                                            <span class="user-email" style="color: #1e293b; font-weight: 500;">{{ $usuario->email }}</span>
                                        </p>
                                    </td>
                                </tr>
                            </table>

                            <!-- Aviso de Seguridad -->
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; background-color: #fffbeb; border: 1px solid #fde68a; border-left: 4px solid #d4a72c; border-radius: 6px; border-collapse: separate; margin-bottom: 32px;">
                                <tr>
                                    <td style="padding: 14px 16px;">
                                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                                            <tr>
                                                <td width="28" valign="top" style="width: 28px; vertical-align: top; padding-top: 1px; padding-right: 10px; color: #b45309; font-size: 17px; line-height: 1.2;">
                                                    &#9888;&#xFE0E;
                                                </td>
                                                <td valign="top" style="vertical-align: top;">
                                                    <p style="margin: 0; font-size: 13.5px; line-height: 1.55; color: #78350f;">
                                                        Por razones de seguridad, el sistema le solicitará cambiar esta contraseña temporal obligatoriamente durante su primer inicio de sesión.
                                                    </p>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>

                            <!-- Llamado a la Acción -->
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                                <tr>
                                    <td align="center" style="text-align: center;">
                                        <a href="{{ url('/login') }}" target="_blank" class="cta-button" style="display: inline-block; background-color: #102f56; color: #ffffff; text-decoration: none; font-size: 15px; font-weight: 600; letter-spacing: 0.01em; padding: 14px 36px; border-radius: 8px; border-bottom: 2px solid #d4a72c; box-shadow: 0 2px 6px rgba(16, 47, 86, 0.18);">
                                            Ingresar al Sistema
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
                            Consultora SEJ &middot; Mensaje automático del Sistema de Gestión Interna
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
