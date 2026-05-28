'use client'

import { motion } from 'framer-motion'

import {
  FaWhatsapp,
  FaInstagram,
  FaShieldAlt,
  FaNetworkWired,
  FaBroadcastTower,
  FaBuilding,
  FaLock,
  FaServer,
  FaCamera,
  FaMicrochip,
  FaGlobe,
  FaArrowRight
} from 'react-icons/fa'

const services = [
  {
    icon: <FaBroadcastTower />,
    title: 'Fibra Óptica',
    description: 'Infraestrutura óptica corporativa de alta performance.'
  },
  {
    icon: <FaNetworkWired />,
    title: 'Cabeamento Estruturado',
    description: 'Projetos profissionais certificados para empresas.'
  },
  {
    icon: <FaServer />,
    title: 'PABX IP',
    description: 'Telefonia IP moderna e inteligente.'
  },
  {
    icon: <FaLock />,
    title: 'Controle de Acesso',
    description: 'Segurança inteligente para empresas e condomínios.'
  },
  {
    icon: <FaCamera />,
    title: 'CFTV',
    description: 'Monitoramento avançado e segurança eletrônica.'
  },
  {
    icon: <FaShieldAlt />,
    title: 'Sistemas de Segurança',
    description: 'Proteção tecnológica integrada.'
  },
  {
    icon: <FaMicrochip />,
    title: 'Automação Residencial',
    description: 'Casas inteligentes e conectadas.'
  },
  {
    icon: <FaGlobe />,
    title: 'Certificações',
    description: 'Certificação de redes e fibras ópticas.'
  }
]

const projects = [
  'Infraestrutura Corporativa',
  'Redes Empresariais',
  'Data Centers',
  'Automação Inteligente'
]

export default function Home() {
  return (
    <main className="bg-black text-white overflow-hidden">

      {/* FUNDO */}
      <div className="fixed inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,#1d4ed8_0%,transparent_60%)]"></div>
      </div>

      {/* WHATSAPP FLUTUANTE */}
      <a
        href="https://wa.me/553433523878"
        target="_blank"
        className="fixed bottom-8 right-8 z-50 bg-green-500 hover:scale-110 transition rounded-full p-5 shadow-[0_0_40px_rgba(34,197,94,0.6)]"
      >
        <FaWhatsapp size={34} />
      </a>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center px-6 overflow-hidden">

        <div className="absolute inset-0">
          <img
            src="/images/mascote.jpeg"
            className="w-full h-full object-cover opacity-10"
          />
        </div>

        {/* PARTÍCULAS */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -1000],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                delay: Math.random() * 5
              }}
              className="absolute w-2 h-2 bg-blue-500 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                bottom: '-20px'
              }}
            />
          ))}
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/80 to-black"></div>

        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          {/* TEXTO */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >

            <motion.img
              src="/images/logo-white.jpeg"
              alt="Kobadias"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5 }}
              className="max-w-md mb-10"
            />

            <h1 className="text-5xl lg:text-8xl font-black leading-tight mb-8">
              TECNOLOGIA
              <span className="block text-blue-500">
                QUE CONECTA
              </span>
            </h1>

            <p className="text-gray-300 text-xl leading-relaxed mb-10 max-w-2xl">
              Soluções premium em infraestrutura tecnológica,
              fibra óptica, automação, segurança eletrônica,
              conectividade corporativa e projetos inteligentes.
            </p>

            <div className="flex flex-wrap gap-5">

              <a
                href="https://wa.me/553433523878"
                target="_blank"
                className="group bg-blue-600 hover:bg-blue-500 transition px-10 py-5 rounded-2xl font-bold text-lg flex items-center gap-3 shadow-[0_0_50px_rgba(59,130,246,0.4)]"
              >
                Solicitar Orçamento
                <FaArrowRight className="group-hover:translate-x-1 transition" />
              </a>

              <a
                href="https://instagram.com/kobadias.engenharia"
                target="_blank"
                className="border border-white/20 hover:bg-white/10 transition px-10 py-5 rounded-2xl font-bold text-lg flex items-center gap-3"
              >
                <FaInstagram />
                Instagram
              </a>

            </div>

          </motion.div>

          {/* MASCOTE */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5 }}
            className="relative flex justify-center"
          >

            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                repeat: Infinity,
                duration: 5
              }}
              className="absolute w-[500px] h-[500px] bg-blue-600/30 blur-3xl rounded-full"
            />

            <motion.img
              src="/images/mascote.jpeg"
              alt="Mascote Kobadias"
              animate={{
                y: [0, -15, 0]
              }}
              transition={{
                repeat: Infinity,
                duration: 5
              }}
              className="relative z-10 rounded-3xl shadow-[0_0_80px_rgba(59,130,246,0.5)] max-h-[850px] border border-blue-500/30"
            />

          </motion.div>

        </div>

      </section>

      {/* SOBRE */}
      <section className="py-32 px-6 bg-gradient-to-b from-black to-slate-950">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >

            <h2 className="text-5xl font-black mb-10">
              KOBADIAS
              <span className="block text-blue-500">
                ENGENHARIA
              </span>
            </h2>

            <p className="text-gray-300 text-xl leading-relaxed mb-8">
              Especialistas em soluções tecnológicas de alta performance,
              infraestrutura corporativa, segurança eletrônica e conectividade.
            </p>

            <p className="text-gray-400 text-lg leading-relaxed">
              Atendemos empresas, indústrias, condomínios e projetos
              inteligentes em todo território nacional.
            </p>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="grid grid-cols-2 gap-6"
          >

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
              <h3 className="text-5xl font-black text-blue-500 mb-3">100%</h3>
              <p className="text-gray-300">Projetos personalizados</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
              <h3 className="text-5xl font-black text-blue-500 mb-3">Brasil</h3>
              <p className="text-gray-300">Atendimento nacional</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
              <h3 className="text-5xl font-black text-blue-500 mb-3">24h</h3>
              <p className="text-gray-300">Suporte especializado</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
              <h3 className="text-5xl font-black text-blue-500 mb-3">IA</h3>
              <p className="text-gray-300">Tecnologia avançada</p>
            </div>

          </motion.div>

        </div>

      </section>

      {/* SERVIÇOS */}
      <section className="py-32 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-24">
            <h2 className="text-5xl font-black mb-6">
              ÁREAS DE
              <span className="text-blue-500"> ATUAÇÃO</span>
            </h2>

            <p className="text-gray-400 text-xl">
              Soluções premium em tecnologia e engenharia.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.03 }}
                className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 hover:border-blue-500 transition group"
              >

                <div className="text-5xl text-blue-500 mb-6 group-hover:scale-110 transition">
                  {service.icon}
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>

              </motion.div>
            ))}

          </div>

        </div>

      </section>

      {/* GALERIA */}
      <section className="py-32 px-6 bg-gradient-to-b from-slate-950 to-black">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-24">
            <h2 className="text-5xl font-black mb-6">
              PROJETOS E
              <span className="text-blue-500"> SOLUÇÕES</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {projects.map((project, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 h-80"
              >

                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black"></div>

                <div className="absolute inset-0 flex items-end p-8">
                  <h3 className="text-3xl font-black">
                    {project}
                  </h3>
                </div>

              </motion.div>
            ))}

          </div>

        </div>

      </section>

      {/* CONTATO */}
      <section className="py-32 px-6 relative overflow-hidden">

        <div className="absolute inset-0 opacity-10">
          <img
            src="/images/logo-dark.jpeg"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">

          <motion.h2
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-5xl lg:text-7xl font-black mb-10"
          >
            VAMOS CONSTRUIR
            <span className="block text-blue-500">
              SEU PROJETO
            </span>
          </motion.h2>

          <p className="text-xl text-gray-300 leading-relaxed mb-14 max-w-3xl mx-auto">
            Infraestrutura tecnológica profissional,
            soluções inteligentes e atendimento especializado
            em todo Brasil.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-16">

            <a
              href="https://wa.me/553433523878"
              target="_blank"
              className="bg-blue-600 hover:bg-blue-500 transition px-10 py-5 rounded-2xl font-bold text-xl shadow-[0_0_50px_rgba(59,130,246,0.5)]"
            >
              WhatsApp
            </a>

            <a
              href="mailto:kobadiasengenharia@gmail.com"
              className="border border-white/20 hover:bg-white/10 transition px-10 py-5 rounded-2xl font-bold text-xl"
            >
              E-mail
            </a>

          </div>

          <div className="text-gray-400 text-lg space-y-3">
            <p>📞 (34) 3352-3878</p>
            <p>📧 kobadiasengenharia@gmail.com</p>
            <p>📍 Atendimento em todo Brasil</p>
            <p>📸 @kobadias.engenharia</p>
          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 text-center text-gray-500 bg-black">
        © 2026 KOBADIAS ENGENHARIA — Tecnologia que conecta.
      </footer>

    </main>
  )
}