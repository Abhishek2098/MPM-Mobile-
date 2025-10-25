// src/emails/EnquiryEmail.tsx
import * as React from "react";
import {
  Html,
  Head,
  Body,
  Container,
  Heading,
  Text,
  Section,
  Hr,
} from 
"@react-email/components";

type Props = {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  date?: string;
  message?: string;
};

export default function EnquiryEmail(props: Props) {
  const { name, email, phone, service, date, message } = props;

  return (
    <Html>
      <Head />
      <Body style={{ backgroundColor: "#0B0B0C", color: "#fff", fontFamily: "Inter, Arial, sans-serif" }}>
        <Container style={{ padding: "24px", maxWidth: 640, margin: "0 auto" }}>
          <Heading as="h2" style={{ margin: 0, marginBottom: 8 }}>
            New enquiry from {name}
          </Heading>
          <Text style={{ marginTop: 0, color: "rgba(255,255,255,.7)" }}>
            You’ve received a new enquiry from the website.
          </Text>

          <Section style={{ background: "rgba(255,255,255,.06)", padding: 16, borderRadius: 12 }}>
            <Text><b>Name:</b> {name}</Text>
            <Text><b>Email:</b> {email}</Text>
            {phone && <Text><b>Phone:</b> {phone}</Text>}
            {service && <Text><b>Service:</b> {service}</Text>}
            {date && <Text><b>Preferred date:</b> {date}</Text>}
            {message && (
              <>
                <Hr style={{ borderColor: "rgba(255,255,255,.12)" }} />
                <Text style={{ whiteSpace: "pre-wrap" }}>{message}</Text>
              </>
            )}
          </Section>

          <Text style={{ fontSize: 12, color: "rgba(255,255,255,.5)", marginTop: 16 }}>
            — MPM Studios
          </Text>
        </Container>
      </Body>
    </Html>
  );
}