import { Mail, Phone, MapPin, Download } from "lucide-react";
import { useState } from "react";

/**
 * Contact Component - Cyberpunk Minimalista
 * Seção de contato com formulário e opção de download de currículo
 */

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 3000);
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-32 bg-secondary/20 border-t border-cyan/10"
    >
      <div className="container max-w-6xl mx-auto px-4">
        {/* Section header */}
        <div className="space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-purple">Entre em</span>
            <span className="text-foreground"> Contato</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Interessado em colaborar? Envie uma mensagem ou conecte-se através
            dos canais abaixo
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact info */}
          <div className="space-y-6">
            {/* Email */}
            <div className="p-6 rounded-lg border border-cyan/20 hover:border-cyan/50 bg-background/50 hover:bg-background/80 transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <Mail className="text-cyan" size={24} />
                <h3 className="text-lg font-bold text-cyan">Email</h3>
              </div>
              <a
                href="mailto:guilherme.rc.98@gmail.com"
                className="text-foreground hover:text-cyan transition-colors"
              >
                guilherme.rc.98@gmail.com
              </a>
            </div>

            {/* Phone */}
            <div className="p-6 rounded-lg border border-purple/20 hover:border-purple/50 bg-background/50 hover:bg-background/80 transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <Phone className="text-purple" size={24} />
                <h3 className="text-lg font-bold text-purple">Telefone</h3>
              </div>
              <a
                href="tel:+5512988263658"
                className="text-foreground hover:text-purple transition-colors"
              >
                +55 (12) 98826-3658
              </a>
            </div>

            {/* Location */}
            <div className="p-6 rounded-lg border border-cyan/20 hover:border-cyan/50 bg-background/50 hover:bg-background/80 transition-all duration-300">
              <div className="flex items-center gap-3 mb-3">
                <MapPin className="text-cyan" size={24} />
                <h3 className="text-lg font-bold text-cyan">Localização</h3>
              </div>
              <p className="text-foreground">
                São José dos Campos - São Paulo, Brasil
              </p>
            </div>

            {/* Download CV */}
            <a
              href="#"
              className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-gradient-to-r from-cyan to-purple text-black font-bold rounded hover:shadow-lg hover:shadow-cyan/50 transition-all duration-300 transform hover:scale-105"
            >
              <Download size={20} />
              Download Currículo
            </a>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-2">
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-lg border border-cyan/20 hover:border-cyan/50 bg-background/50 hover:bg-background/80 transition-all duration-300 space-y-6"
            >
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Nome
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded bg-secondary border border-cyan/20 text-foreground placeholder-muted-foreground focus:border-cyan focus:outline-none transition-colors"
                  placeholder="Seu nome"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded bg-secondary border border-cyan/20 text-foreground placeholder-muted-foreground focus:border-cyan focus:outline-none transition-colors"
                  placeholder="seu.email@exemplo.com"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Assunto
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded bg-secondary border border-cyan/20 text-foreground placeholder-muted-foreground focus:border-cyan focus:outline-none transition-colors"
                  placeholder="Assunto da mensagem"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Mensagem
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-2 rounded bg-secondary border border-cyan/20 text-foreground placeholder-muted-foreground focus:border-cyan focus:outline-none transition-colors resize-none"
                  placeholder="Sua mensagem..."
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="w-full px-6 py-3 bg-cyan text-black font-bold rounded hover:shadow-lg hover:shadow-cyan/50 transition-all duration-300 transform hover:scale-105"
              >
                {submitted ? "Mensagem Enviada!" : "Enviar Mensagem"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
