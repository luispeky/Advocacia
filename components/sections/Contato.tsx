import { Mail, Phone, MapPin } from "lucide-react";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

export default function Contato() {
  return (
    <section
      id="contato"
      className="bg-slate-950 py-28 text-white"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Cabeçalho */}

        <div className="mx-auto mb-20 max-w-2xl text-center">

          <span className="border-l-4 border-amber-400 pl-4 text-sm uppercase tracking-[0.4em] text-amber-400">
            Contato
          </span>

          <h2 className="mt-8 text-5xl font-light">
            Vamos conversar.
          </h2>

          <p className="mt-6 text-lg text-slate-400">
            Entre em contato e receba um atendimento jurídico personalizado.
          </p>

        </div>

        <div className="grid gap-16 lg:grid-cols-2">

          {/* Informações */}

          <div>

            <h3 className="mb-8 text-3xl font-light">
              Informações
            </h3>

            <div className="space-y-8">

              <div className="flex items-center gap-5">

                <Phone className="text-amber-400" size={22} />

                <div>
                  <h4 className="font-medium">
                    Telefone
                  </h4>

                  <p className="text-slate-400">
                    (11) 99999-9999
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-5">

                <Mail className="text-amber-400" size={22} />

                <div>
                  <h4 className="font-medium">
                    E-mail
                  </h4>

                  <p className="text-slate-400">
                    contato@advocacia.com.br
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-5">

                <MapPin className="text-amber-400" size={22} />

                <div>
                  <h4 className="font-medium">
                    Endereço
                  </h4>

                  <p className="text-slate-400">
                    São Paulo • SP
                  </p>
                </div>

              </div>

            </div>

            {/* Redes Sociais */}

            <div className="mt-14">

              <h4 className="mb-5 text-lg font-medium">
                Redes Sociais
              </h4>

              <div className="flex gap-4">

                <a
                  href="#"
                  className="rounded-full border border-white/10 p-4 transition duration-300 hover:border-amber-400 hover:bg-amber-400 hover:text-slate-950"
                >
                  <FaInstagram size={18} />
                </a>

                <a
                  href="#"
                  className="rounded-full border border-white/10 p-4 transition duration-300 hover:border-amber-400 hover:bg-amber-400 hover:text-slate-950"
                >
                  <FaFacebookF size={18} />
                </a>

                <a
                  href="#"
                  className="rounded-full border border-white/10 p-4 transition duration-300 hover:border-amber-400 hover:bg-amber-400 hover:text-slate-950"
                >
                  <FaLinkedinIn size={18} />
                </a>

                <a
                  href="#"
                  className="rounded-full border border-white/10 p-4 transition duration-300 hover:border-green-500 hover:bg-green-500"
                >
                  <FaWhatsapp size={18} />
                </a>

              </div>

            </div>

          </div>

          {/* Formulário */}

          <div className="rounded-2xl border border-white/10 bg-slate-900 p-10">

            <h3 className="mb-8 text-3xl font-light">
              Envie sua mensagem
            </h3>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Nome"
                className="w-full rounded-lg border border-white/10 bg-slate-950 px-5 py-4 outline-none transition focus:border-amber-400"
              />

              <input
                type="email"
                placeholder="E-mail"
                className="w-full rounded-lg border border-white/10 bg-slate-950 px-5 py-4 outline-none transition focus:border-amber-400"
              />

              <textarea
                rows={5}
                placeholder="Como podemos ajudar?"
                className="w-full resize-none rounded-lg border border-white/10 bg-slate-950 px-5 py-4 outline-none transition focus:border-amber-400"
              />

              <button
                type="submit"
                className="w-full rounded-lg bg-amber-400 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-950 transition hover:bg-amber-300"
              >
                Enviar
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}