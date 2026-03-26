import nodemailer from 'nodemailer';

type BookingEmailPayload = {
  customerEmail: string;
  customerName: string;
  roomName: string;
  startAt: string;
  endAt: string;
  totalAmount: string;
};

function getTransporter() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass }
  });
}

export async function sendBookingCreatedEmail(payload: BookingEmailPayload) {
  const transporter = getTransporter();
  const from = process.env.SMTP_FROM;

  if (!transporter || !from) {
    return;
  }

  await transporter.sendMail({
    from,
    to: payload.customerEmail,
    subject: `Reserva confirmada: ${payload.roomName}`,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.5;">
        <h2>Tu reserva fue creada</h2>
        <p>Hola ${payload.customerName},</p>
        <p>Tu reserva quedó confirmada.</p>
        <ul>
          <li><strong>Sala:</strong> ${payload.roomName}</li>
          <li><strong>Inicio:</strong> ${payload.startAt}</li>
          <li><strong>Fin:</strong> ${payload.endAt}</li>
          <li><strong>Total:</strong> ${payload.totalAmount}</li>
        </ul>
      </div>
    `
  });
}
