import * as React from "react";

interface EmailTemplateProps {
  name: string;
}

export const EmailTemplate: React.FC<Readonly<EmailTemplateProps>> = ({
  name,
}) => (
  <div>
    <h1>Bienvenue, {name} !</h1>
    <p>Merci de vous être inscrit sur Neo Project.</p>
  </div>
);
