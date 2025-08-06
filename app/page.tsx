'use client'

import { useState } from 'react'
import { 
  Target, 
  DollarSign, 
  Smartphone, 
  Users, 
  Clock, 
  CheckCircle, 
  Star,
  ArrowRight,
  MessageCircle,
  Calendar,
  Award,
  Zap,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  Eye,
  Heart,
  Shield,
  Gift,
  Timer,
  MapPin,
  AlertCircle,
  Phone,
  Mail,
  Instagram,
  HelpCircle,
  MessageSquare
} from 'lucide-react'
import ScrollToTop from '@/components/scroll-to-top'

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center bg-slate-900 text-white relative overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: "url('/images/hero-map-background.png')"
          }}
        ></div>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-slate-900/60"></div>
        
        {/* Sonar/Radar Animation */}
        <div className="sonar-container">
          <div className="sonar-wave"></div>
          <div className="sonar-wave"></div>
          <div className="sonar-wave"></div>
          <div className="sonar-wave"></div>
        </div>
        
        <div className="radar-container">
          <div className="radar-grid">
            <div className="radar-circle"></div>
            <div className="radar-circle"></div>
            <div className="radar-circle"></div>
            <div className="radar-circle"></div>
            <div className="radar-line horizontal"></div>
            <div className="radar-line vertical"></div>
          </div>
          <div className="radar-sweep"></div>
        </div>
        
        <div className="container mx-auto px-6 text-center relative z-10 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
            PERSONAL AUTHORITY
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-slate-300 max-w-4xl mx-auto leading-relaxed">
            2 dias intensivos para tatuadores que querem construir uma marca pessoal forte e atrair clientes qualificados pelas redes sociais
          </p>
          <div className="mb-8 flex items-center justify-center gap-6 flex-wrap">
            <div className="flex items-center gap-2 text-slate-300">
              <MapPin className="w-5 h-5 text-blue-400" />
              <span>São Paulo - SP</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Calendar className="w-5 h-5 text-blue-400" />
              <span>04 e 05 de Outubro de 2025</span>
            </div>
          </div>
          <button 
            onClick={() => scrollToSection('lead')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg text-lg shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            QUERO SABER MAIS!
          </button>
        </div>
      </section>

      {/* Lead Section */}
      <section id="lead" className="py-20 bg-white max-w-7xl mx-auto">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Você tem uma arte incrível, mas ninguém te conhece?
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto">
              O problema não é sua técnica. É que você ainda não construiu uma <strong>marca pessoal forte</strong> que te posicione como referência no mercado.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-8 rounded-xl bg-slate-50 border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Posicionamento Estratégico</h3>
              <p className="text-gray-600">Aprenda a se posicionar como autoridade no seu nicho e atrair os clientes certos</p>
            </div>
            <div className="text-center p-8 rounded-xl bg-slate-50 border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Crescimento Orgânico</h3>
              <p className="text-gray-600">Estratégias comprovadas para crescer nas redes sociais sem depender de sorte</p>
            </div>
            <div className="text-center p-8 rounded-xl bg-slate-50 border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Autoridade Digital</h3>
              <p className="text-gray-600">Construa uma reputação sólida que faz clientes te procurarem</p>
            </div>
          </div>

          <div>
            <div className="bg-white p-8 md:p-12 mb-12 max-w-6xl mx-auto">
              <p className="text-lg md:text-xl leading-relaxed text-gray-700 mb-6">
                No mundo digital, <strong>talento técnico não é mais suficiente</strong>. Enquanto muitos tatuadores competem por preço e dependem apenas de indicações e anúncios, os profissionais que se destacam construíram algo muito mais valioso: <strong>uma marca pessoal sólida</strong>.
              </p>
              <p className="text-lg md:text-xl leading-relaxed text-gray-700">
                <strong>Marca pessoal</strong> é a percepção consistente que as pessoas têm sobre você como profissional. É o que faz um cliente escolher especificamente o seu trabalho, mesmo pagando mais caro. Construir sua marca pessoal da maneira correta te dá uma vantagem que chega a parecer até injusta, pois além de aumentar o valor que as pessoas enxergam no seu trabalho, é algo impossível de ser copiado, você é único(a).
              </p>
            </div>

            {/* Benefits */}
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <div className="bg-slate-50 border border-slate-200 rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="text-xl font-bold mb-3 text-gray-900">Clientes Qualificados</h4>
                <ul className="text-left space-y-2 text-gray-700">
                  <li>• Atraia clientes que valorizam seu trabalho e pagam o preço justo</li>
                  <li>• Domine estratégias para se posicionar como especialista no seu estilo e sua região</li>
                  <li>• Crie uma comunicação que educa, qualifica e cria relacionamento com sua audiência</li>
                </ul>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="text-xl font-bold mb-3 text-gray-900">Aumento Real no Ticket Médio</h4>
                <ul className="text-left space-y-2 text-gray-700">
                  <li>• Construção de autoridade que justifica preços premium</li>
                  <li>• Storytelling da maneira correta para as pessoas te ouvirem</li>
                  <li>• O segredo para comunicar Valor Percebido sem falar de preços</li>
                </ul>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-blue-600" />
                </div>
                <h4 className="text-xl font-bold mb-3 text-gray-900">Redes Sociais que Realmente Convertem</h4>
                <ul className="text-left space-y-2 text-gray-700">
                  <li>• Entendimento de o que postar, porquê postar e como postar</li>
                  <li>• Domínio da narrativa visual do seu processo criativo</li>
                  <li>• Criação de conteúdo estratégico que gera engajamento e vendas</li>
                </ul>
              </div>
            </div>

            {/* Why Presential */}
            <div className="bg-slate-800 rounded-xl p-8 md:p-12 text-white mb-16 shadow-xl max-w-6xl mx-auto">
              <h3 className="text-3xl md:text-4xl font-bold mb-6 text-center flex items-center justify-center gap-3">
                <Zap className="w-8 h-8 text-blue-400" />
                Por que presencial faz TODA a diferença?
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Eye className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2">Foco Total</h4>
                    <p className="text-slate-300">Sem distrações do dia a dia. 2 dias dedicados exclusivamente ao seu crescimento profissional.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2">Networking Real</h4>
                    <p className="text-slate-300">Conexões genuínas com outros tatuadores que pensam como você.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2">Implementação Imediata</h4>
                    <p className="text-slate-300">Você sai da imersão com estratégias prontas para aplicar no mesmo dia.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2">Mentoria Direta</h4>
                    <p className="text-slate-300">Acesso direto ao mentor para tirar dúvidas específicas do seu negócio.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Target Audience */}
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12 max-w-6xl mx-auto">
              <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center text-gray-900">
                Esta imersão é para você se você:
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  "Quer se tornar referência no seu nicho e região",
                  "Está cansado de competir disputar mercado na luta dos preços",
                  "Tem talento, mas sente que não consegue comunicar seu valor",
                  "Quer uma agenda que não dependa de promoções",
                  "Busca independência de terceiros para conseguir clientes",
                  "Deseja construir um negócio sólido e reconhecido atrelado ao seu nome"
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                    <p className="text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Result */}
            <div className="text-center bg-slate-800 border border-slate-700 rounded-2xl p-8 md:p-12 text-white max-w-6xl mx-auto">
              <div className="flex items-center justify-center mb-4">
                <Award className="w-8 h-8 text-blue-400 mr-3" />
                <h3 className="text-2xl md:text-3xl font-bold">O resultado?</h3>
              </div>
              <p className="text-lg md:text-xl font-semibold text-slate-300">
                Você irá concluir a imersão com uma marca pessoal estratégica montada e clareza total sobre todas suas postagens daqui pra frente.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <button 
                onClick={() => scrollToSection('pricing')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center gap-2 mx-auto"
              >
                <Target className="w-6 h-6" />
                QUERO CONSTRUIR MINHA AUTORIDADE
              </button>
            <p className="text-gray-600 mt-4">
              Junte-se aos tatuadores que estão transformando seguidores em clientes pagantes
            </p>
          </div>
        </div>
      </section>

      {/* About Raphael Saru Section */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Idealizador da imersão
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Content */}
            <div className="text-white">
              <h3 className="text-3xl font-bold mb-6 text-blue-400">Raphael Saru</h3>
              
              <p className="text-lg mb-6 leading-relaxed">
                Depois de mais de 12 anos no marketing digital, desde 2013, passando por sócio-fundador de empresas, desenvolvimento de estratégias de branding e criação de métodos próprios, resolvi unir toda minha experiência com o poder da inteligência artificial para entregar resultados ainda mais estratégicos em posicionamento e comunicação.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Empresário Digital</h4>
                    <p className="text-gray-300">
                      Trajetória sólida desde 2013, tendo co-fundado empresas como Projeto Tattoo, DNA4 e participado como mentor na mentoria 10x Pro para tatuadores.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Especialista em Branding e Posicionamento</h4>
                    <p className="text-gray-300">
                      Experiência na criação completa de branding pessoal, autoridade digital e estratégias de publicidade/marketing.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Atuação no Mercado da Tatuagem</h4>
                    <p className="text-gray-300">
                      Atua no mercado da tatuagem desde 2002, participando de convenções e ajudando artistas diretamente a se posicionarem e consolidarem suas carreiras por meio da comunicação.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="relative z-10">
                <img 
                  src="/images/rapha-saru.webp" 
                  alt="Raphael Saru" 
                  className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
                />
              </div>
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-2xl transform rotate-3 scale-105"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Escolha seu investimento
            </h2>
            <p className="text-xl text-gray-600">
              Duas opções pensadas para diferentes perfis de tatuadores
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
            {/* Single Plan */}
            <div className="bg-white rounded-xl p-8 shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">SINGLE</h3>
                <p className="text-gray-600 mb-6">Para quem vai sozinho</p>
                <div className="text-5xl font-bold text-gray-900 mb-2">R$ 897</div>
                <p className="text-gray-500">à vista no PIX</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span>2 dias de imersão completa</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span>Material didático exclusivo</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span>Coffee break e almoço inclusos</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span>Certificado de participação</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span>Grupo VIP no WhatsApp</span>
                </li>
              </ul>
              <button className="w-full bg-slate-700 hover:bg-slate-800 text-white font-bold py-4 text-lg rounded-lg">
                GARANTIR VAGA SINGLE
              </button>
            </div>

            {/* Duo Plan */}
            <div className="bg-blue-600 rounded-xl p-8 shadow-xl border-2 border-blue-500 transform scale-105 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2">
                <Star className="w-4 h-4" />
                MAIS POPULAR
              </div>
              <div className="text-center mb-8 text-white">
                <h3 className="text-2xl font-bold mb-2">DUO</h3>
                <p className="text-blue-100 mb-6">Para quem vai acompanhado</p>
                <div className="text-5xl font-bold mb-2">R$ 697</div>
                <p className="text-blue-200">cada pessoa à vista no PIX</p>
              </div>
              <ul className="space-y-4 mb-8 text-white">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-200" />
                  <span>2 dias de imersão completa</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-200" />
                  <span>Material didático exclusivo</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-200" />
                  <span>Coffee break e almoço inclusos</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-200" />
                  <span>Certificado de participação</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-200" />
                  <span>Grupo VIP no WhatsApp</span>
                </li>
                <li className="flex items-center gap-3">
                  <DollarSign className="w-5 h-5 text-blue-200" />
                  <span><strong>Economia de R$ 400 no total</strong></span>
                </li>
              </ul>
              <button className="w-full bg-white text-blue-600 hover:bg-gray-100 font-bold py-4 text-lg rounded-lg">
                GARANTIR VAGA DUO
              </button>
            </div>
          </div>

          {/* Urgency */}
          <div className="bg-slate-800 rounded-xl p-8 md:p-12 text-white text-center shadow-xl">
            <h3 className="text-3xl md:text-4xl font-bold mb-6 flex items-center justify-center gap-3">
              <AlertCircle className="w-8 h-8 text-red-400" />
              ATENÇÃO: Desconto por tempo limitado!
            </h3>
            <p className="text-xl mb-6">
              Este valor promocional é válido apenas até <strong>20 de agosto de 2025</strong>
            </p>
            <p className="text-lg mb-8">
              Após essa data, o investimento volta para o valor normal de <strong>R$ 1.297</strong>
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-slate-700 rounded-xl p-6">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Timer className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-bold text-lg mb-2">Vagas Limitadas</h4>
                <p className="text-slate-300">Apenas 30 vagas disponíveis</p>
              </div>
              <div className="bg-slate-700 rounded-xl p-6">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-bold text-lg mb-2">Data Única</h4>
                <p className="text-slate-300">Próxima turma apenas em 2026</p>
              </div>
              <div className="bg-slate-700 rounded-xl p-6">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-bold text-lg mb-2">Sem Gravação</h4>
                <p className="text-slate-300">Conteúdo exclusivo presencial</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-8">
            <p className="text-gray-600 italic">Sua marca pessoal é o ativo mais valioso da sua carreira.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900 flex items-center justify-center gap-3">
              <HelpCircle className="w-8 h-8 text-blue-600" />
              PERGUNTAS FREQUENTES
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            {[
              {
                category: "SOBRE O EVENTO",
                questions: [
                  {
                    q: "Preciso ser tatuador para participar?",
                    a: "Sim, a Personal Authority é específica para tatuadores. Todo conteúdo, exemplos e estratégias são direcionados para o universo da tatuagem. Se você é piercer, proprietário de estúdio ou trabalha com arte corporal, também pode se beneficiar."
                  },
                  {
                    q: "Preciso de experiência prévia em marketing digital?",
                    a: "Não. A imersão foi desenhada para tatuadores iniciantes e intermediários. Começamos do básico e evoluímos para estratégias avançadas. Se você já tem conhecimento, vai aprofundar e sistematizar suas práticas."
                  },
                  {
                    q: "Vou aprender técnicas de tatuagem?",
                    a: "Não. O foco é 100% em marca pessoal e comunicação. Assumimos que você já domina a técnica da tatuagem e quer aprender a comunicar seu valor e atrair mais clientes."
                  }
                ]
              },
              {
                category: "SOBRE PAGAMENTO",
                questions: [
                  {
                    q: "Posso parcelar no cartão?",
                    a: "Sim! Parcelamos em até 10x sem juros no cartão de crédito. Para pagamento à vista no PIX, oferecemos 10% de desconto."
                  },
                  {
                    q: "Como funciona o Plano Duo?",
                    a: "Você se inscreve junto com outro tatuador e ambos pagam R$ 697 cada (ao invés de R$ 897). Podem ser parceiros de trabalho, amigos ou conhecidos. A economia total é de R$ 400."
                  }
                ]
              },
              {
                category: "SOBRE LOGÍSTICA",
                questions: [
                  {
                    q: "Onde será realizado o evento?",
                    a: "O local será informado por email após a confirmação da inscrição, sempre em espaço de fácil acesso e com estrutura completa. Histórico de eventos em São Paulo/SP."
                  },
                  {
                    q: "O almoço está incluso?",
                    a: "Sim! Coffee breaks manhã/tarde e almoços dos dois dias estão inclusos no valor da inscrição."
                  }
                ]
              }
            ].map((category, categoryIndex) => (
              <div key={categoryIndex} className="mb-8">
                <h3 className="text-xl font-bold mb-4 text-gray-900">{category.category}</h3>
                <div className="space-y-4">
                  {category.questions.map((faq, index) => {
                    const globalIndex = categoryIndex * 10 + index
                    return (
                      <div key={globalIndex} className="bg-white rounded-lg shadow-md">
                        <button
                          onClick={() => toggleFaq(globalIndex)}
                          className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                        >
                          <span className="font-semibold text-gray-900 flex items-center gap-2">
                            <HelpCircle className="w-5 h-5 text-blue-600" />
                            {faq.q}
                          </span>
                          {openFaq === globalIndex ? (
                            <ChevronUp className="w-5 h-5 text-gray-500" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-500" />
                          )}
                        </button>
                        {openFaq === globalIndex && (
                          <div className="px-6 pb-4">
                            <p className="text-gray-700 leading-relaxed">{faq.a}</p>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}

            {/* Contact */}
            <div className="bg-slate-800 border border-slate-700 rounded-2xl text-white p-8 text-center">
              <h3 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2">
                <AlertCircle className="w-6 h-6 text-red-400" />
                AINDA TEM DÚVIDAS?
              </h3>
              <div className="mb-6">
                <p className="mb-2 flex items-center justify-center gap-2">
                  <Phone className="w-5 h-5 text-blue-400" />
                  <strong>Fale direto com nossa equipe:</strong>
                </p>
                <p>WhatsApp: (11) 99999-9999</p>
                <p>Email: contato@personalauthority.com.br</p>
                <p>Horário: Segunda a sexta, 9h às 18h</p>
              </div>
              <button className="bg-white text-green-600 hover:bg-gray-100 font-bold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 flex items-center gap-2 mx-auto">
                <MessageSquare className="w-5 h-5" />
                TIRAR DÚVIDAS NO WHATSAPP
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Sua jornada para se tornar uma autoridade digital começa agora
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto text-slate-300">
            Não deixe que mais um ano passe sem construir a marca pessoal que você merece. 
            Suas habilidades são incríveis, agora é hora de mostrar isso para o mundo.
          </p>
          <button 
            onClick={() => scrollToSection('pricing')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-6 px-12 rounded-lg text-xl shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-3 mx-auto"
          >
            <Zap className="w-6 h-6" />
            GARANTIR MINHA TRANSFORMAÇÃO AGORA
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Personal Authority</h3>
              <p className="text-slate-300">
                Transformando tatuadores em autoridades digitais desde 2024.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contato</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-slate-300">
                  <Phone className="w-4 h-4 text-blue-400" />
                  <span>(11) 99999-9999</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Mail className="w-4 h-4 text-blue-400" />
                  <span>contato@personalauthority.com.br</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Instagram className="w-4 h-4 text-blue-400" />
                  <span>@personalauthority</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Evento</h4>
              <div className="space-y-2 text-slate-300">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-blue-400" />
                  <span>25 e 26 de Janeiro de 2025</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-400" />
                  <span>São Paulo - SP</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-400" />
                  <span>8h às 18h</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8 text-center">
            <p className="text-slate-400 mb-4">
              © 2024 Personal Authority. Todos os direitos reservados.
            </p>
            <p className="text-lg font-semibold text-blue-400">
              P.S.: Lembre-se, o tempo é o único recurso que você não pode recuperar. 
              Invista em você mesmo hoje e colha os frutos por toda sua carreira.
            </p>
          </div>
        </div>
      </footer>
      
      <ScrollToTop />
    </main>
  )
}