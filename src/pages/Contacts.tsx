import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, Facebook, Instagram } from "lucide-react";
import { FormEvent, useState } from "react";
import { toast } from "@/components/ui/sonner";

const Contacts = () => {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<null | { type: "success" | "error"; text: string }>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries()) as Record<string, string>;

    // Простая клиентская валидация
    if (!payload.email || !payload.message) {
      setStatus({ type: "error", text: "Please fill in Email and Message." });
      toast.error("Please fill in Email and Message.");
      return;
    }

    try {
      setSubmitting(true);
      setStatus(null);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      toast.success("Your message has been sent. Thank you!");
      setStatus({ type: "success", text: "Your message has been sent. Thank you!" });
      form.reset();
    } catch (err) {
      toast.error("Failed to send the message. Please try again later.");
      setStatus({ type: "error", text: "Failed to send the message. Please try again later." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Contacts
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Reach out directly to the artists for inquiries and collaborations
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              {/* Davit */}
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle className="font-display text-2xl">Davit Davtyan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <p className="text-muted-foreground">
                        <a className="underline" href="mailto:davitart1985@gmail.com">davitart1985@gmail.com</a>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Phone</p>
                      <p className="text-muted-foreground">
                        <a className="underline" href="tel:+5491158905677">+54 9 11 5890 5677</a>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <a className="text-muted-foreground hover:text-primary" href="https://www.facebook.com/davit.davtyan.928132" target="_blank" rel="noreferrer" aria-label="Davit Facebook">
                      <Facebook className="h-5 w-5" />
                    </a>
                    <a className="text-muted-foreground hover:text-primary" href="https://www.instagram.com/davit_davtyan_art" target="_blank" rel="noreferrer" aria-label="Davit Instagram">
                      <Instagram className="h-5 w-5" />
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Syuzanna */}
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle className="font-display text-2xl">Syuzanna Tarverdyan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <p className="text-muted-foreground">
                        <a className="underline" href="mailto:surents80@gmail.com">surents80@gmail.com</a>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Phone</p>
                      <p className="text-muted-foreground">
                        <a className="underline" href="tel:+5491168236441">+54 9 11 68236441</a>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <a className="text-muted-foreground hover:text-primary" href="https://www.facebook.com/syuzanna.tarverdyan.2025" target="_blank" rel="noreferrer" aria-label="Syuzanna Facebook">
                      <Facebook className="h-5 w-5" />
                    </a>
                    <a className="text-muted-foreground hover:text-primary" href="https://www.instagram.com/syuzanna_tarverdyan_art" target="_blank" rel="noreferrer" aria-label="Syuzanna Instagram">
                      <Instagram className="h-5 w-5" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="font-display text-2xl">Send a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-6" onSubmit={onSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-foreground mb-2">
                        First Name
                      </label>
                      <Input id="firstName" name="firstName" placeholder="Your first name" />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-foreground mb-2">
                        Last Name
                      </label>
                      <Input id="lastName" name="lastName" placeholder="Your last name" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email
                    </label>
                    <Input id="email" name="email" type="email" placeholder="your.email@example.com" required />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                      Subject
                    </label>
                    <Input id="subject" name="subject" placeholder="What is your inquiry about?" />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us about your interest in our artwork..."
                      rows={6}
                      required
                    />
                  </div>

                  {status && (
                    <p className={status.type === "success" ? "text-green-600" : "text-red-600"}>{status.text}</p>
                  )}

                  <Button type="submit" className="w-full" disabled={submitting}>
                    {submitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contacts;