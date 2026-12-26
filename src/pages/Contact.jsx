
import { useState } from "react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    setErrors(prev => ({
      ...prev,
      [name]: ""
    }));

    setSuccess(false);
  }

  function validateForm() {
    const newErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "Name must have at least 3 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailPattern.test(formData.email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must have at least 10 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSuccess(false);

    if (!validateForm()) return;

    setSuccess(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });

    setErrors({});
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white px-5 py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-orange-500 text-center mb-3">
          Contact FoodHub
        </h1>

        <p className="text-gray-400 text-center mb-8">
          Have a question or feedback? We would love to hear from you.
        </p>

        <Card className="border border-gray-700">
          {success && (
            <div
              role="status"
              className="bg-green-500/10 border border-green-500/40 text-green-400 rounded-lg p-4 mb-6"
            >
              Form validated successfully! This is a demo.
              Your message has not been sent to a server yet.
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5"
          >
            <Input
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              error={errors.name}
              autoComplete="name"
            />

            <Input
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              error={errors.email}
              autoComplete="email"
            />

            <Input
              label="Subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Enter subject"
              error={errors.subject}
            />

            <div>
              <label
                htmlFor="contact-message"
                className="block text-gray-300 font-medium mb-2"
              >
                Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                aria-invalid={!!errors.message}
                aria-describedby={
                  errors.message
                    ? "message-error message-count"
                    : "message-count"
                }
                className={`
                  w-full bg-gray-900 text-white
                  border rounded-lg px-4 py-3
                  outline-none focus:border-orange-500
                  ${errors.message
                    ? "border-red-500"
                    : "border-gray-700"}
                `}
              />

              {errors.message && (
                <p
                  id="message-error"
                  className="text-red-400 text-sm mt-2"
                >
                  {errors.message}
                </p>
              )}

              <p
                id="message-count"
                className="text-gray-400 text-sm text-right mt-2"
              >
                {formData.message.length} characters
              </p>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
            >
              Send Message
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}

export default Contact;
