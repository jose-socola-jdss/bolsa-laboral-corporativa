import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Anchor,
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock3,
  HeartHandshake,
  MapPin,
  ShipWheel,
  Sparkles,
  Users,
  X,
  Mail,
  Phone,
  User,
  Calendar,
  Check,
  ChevronRight,
  AlertCircle
} from 'lucide-react';

const metrics = [
  { label: 'Plantas operativas', value: '4', desc: 'Sedes estratégicas costeras' },
  { label: 'Exportaciones mensuales', value: '2,850 Tn', desc: 'Distribución global certificada' },
  { label: 'Colaboradores directos', value: '740+', desc: 'Talento humano calificado' },
  { label: 'Mercados activos', value: '16', desc: 'Presencia en Europa, Asia y América' },
];

const offices = [
  {
    city: 'Callao',
    focus: 'Headquarters, planeamiento comercial y supply chain',
    people: '210 personas',
    lat: 'Sede Principal'
  },
  {
    city: 'Paita',
    focus: 'Procesamiento primario, congelado y despacho exportador',
    people: '310 personas',
    lat: 'Zona Norte'
  },
  {
    city: 'Chimbote',
    focus: 'Calidad, mantenimiento industrial y mejora continua',
    people: '145 personas',
    lat: 'Zona Centro'
  },
  {
    city: 'Manta',
    focus: 'Abastecimiento regional y coordinacion maritima',
    people: '78 personas',
    lat: 'Sede Regional Ecuador'
  },
];

const benefits = [
  'Seguro de salud ampliado para trabajador y dependientes directos.',
  'Bono trimestral por seguridad, puntualidad y objetivos del area.',
  'Movilidad a planta en rutas corporativas y alimentacion subvencionada.',
  'Programa Mar Abierto: becas tecnicas internas y certificaciones de liderazgo.',
];

const jobs = [
  {
    id: 'AZM-LOG-184',
    title: 'Coordinador(a) de Planeamiento Logistico',
    area: 'Logistica',
    location: 'Callao',
    contract: 'Indeterminado',
    schedule: 'Lunes a viernes, 8:00 a 18:00',
    summary:
      'Lidera el flujo de embarques refrigerados, slots navieros y cumplimiento OTIF para cuentas internacionales de alto volumen.',
    responsibilities: [
      'Construir el plan semanal de despachos con operaciones, aduanas y ventas.',
      'Monitorear desbalance de inventarios, ocupacion de camaras y riesgos de corte de frio.',
      'Negociar ventanas operativas con agentes de carga y terminales portuarios.',
    ],
    requirements: [
      'Experiencia minima de 4 anos en exportacion industrial o cadena de frio.',
      'Manejo intermedio de ERP, indicadores OTIF y simulacion de capacidad.',
      'Disponibilidad para visitas a planta y coordinacion con equipos multi sitio.',
    ],
    perks: ['Bono anual por performance', 'Modalidad hibrida 3x2', 'Programa de ingles tecnico'],
    process: ['Filtro curricular', 'Entrevista con Talento', 'Caso tecnico', 'Panel final con Gerencia'],
  },
  {
    id: 'AZM-CAL-207',
    title: 'Supervisor(a) de Aseguramiento de Calidad',
    area: 'Calidad',
    location: 'Paita',
    contract: 'Plazo fijo',
    schedule: 'Turnos rotativos',
    summary:
      'Asegura el cumplimiento de inocuidad, trazabilidad y estandares BRCGS en lineas de valor agregado marino.',
    responsibilities: [
      'Liberar lotes de produccion y validar registros de proceso critico.',
      'Coordinar auditorias internas, planes CAPA y seguimiento a hallazgos.',
      'Formar lideres de turno en higiene, muestreo y cultura de calidad.',
    ],
    requirements: [
      'Formacion en Ingenieria Pesquera, Industrias Alimentarias o afines.',
      'Experiencia de 3 anos en HACCP, BPM y exportacion de alimentos.',
      'Capacidad para liderar equipos en planta y trabajar bajo indicadores.',
    ],
    perks: ['Asignacion por vivienda temporal', 'Comedor corporativo', 'Seguro oncológico'],
    process: ['Postulacion', 'Evaluacion tecnica', 'Entrevista de planta', 'Oferta'],
  },
  {
    id: 'AZM-MNT-091',
    title: 'Tecnico(a) Senior de Refrigeracion Industrial',
    area: 'Mantenimiento',
    location: 'Chimbote',
    contract: 'Indeterminado',
    schedule: 'Lunes a sabado, 7:00 a 16:30',
    summary:
      'Ejecuta mantenimiento preventivo y correctivo en sistemas NH3 y equipos criticos de cadena de frio.',
    responsibilities: [
      'Inspeccionar compresores, condensadores evaporativos y tableros de control.',
      'Registrar parametros, desviaciones y acciones en planes de mantenimiento.',
      'Atender contingencias de planta con enfoque en continuidad y seguridad.',
    ],
    requirements: [
      'Especializacion tecnica en refrigeracion industrial.',
      'Certificacion vigente en seguridad industrial y trabajo en altura.',
      'Experiencia comprobada en sistemas de amoniaco o freon de gran escala.',
    ],
    perks: ['Prima por guardias', 'Kit anual de herramientas', 'Cobertura dental'],
    process: ['Filtro', 'Prueba practica', 'Entrevista', 'Examen medico ocupacional'],
  },
  {
    id: 'AZM-RH-233',
    title: 'Analista de Bienestar y Cultura',
    area: 'Personas',
    location: 'Callao',
    contract: 'Temporal',
    schedule: 'Lunes a viernes, 8:30 a 17:30',
    summary:
      'Activa programas de clima, escucha interna y acompanamiento a operaciones costeras.',
    responsibilities: [
      'Ejecutar iniciativas de bienestar con foco en plantas remotas y staff administrativo.',
      'Medir participacion, satisfaccion y planes de mejora por sede.',
      'Acompanhar procesos de induccion y comunicacion interna.',
    ],
    requirements: [
      'Experiencia minima de 2 anos en cultura o desarrollo humano.',
      'Manejo de encuestas, talleres y reporteria ejecutiva.',
      'Alta capacidad de escucha, organizacion y gestion de eventos.',
    ],
    perks: ['Dia libre por cumpleanos', 'Horario flexible', 'Subsidio educativo'],
    process: ['Filtro curricular', 'Assessment cultural', 'Entrevista final'],
  },
];

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  city: '',
  availability: '',
  summary: '',
  consent: false,
};

const filtersBase = { area: 'Todas', location: 'Todas', contract: 'Todas' };

function App() {
  const [filters, setFilters] = useState(filtersBase);
  const [selectedJobId, setSelectedJobId] = useState(jobs[0].id);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  const areas = ['Todas', ...new Set(jobs.map((job) => job.area))];
  const locations = ['Todas', ...new Set(jobs.map((job) => job.location))];
  const contracts = ['Todas', ...new Set(jobs.map((job) => job.contract))];

  const filteredJobs = useMemo(
    () =>
      jobs.filter(
        (job) =>
          (filters.area === 'Todas' || job.area === filters.area) &&
          (filters.location === 'Todas' || job.location === filters.location) &&
          (filters.contract === 'Todas' || job.contract === filters.contract),
      ),
    [filters],
  );

  const selectedJob = filteredJobs.find((job) => job.id === selectedJobId) || filteredJobs[0] || null;

  useEffect(() => {
    if (selectedJob && selectedJob.id !== selectedJobId) {
      setSelectedJobId(selectedJob.id);
    }
  }, [selectedJob, selectedJobId]);

  const validate = () => {
    const nextErrors = {};
    if (form.fullName.trim().length < 6) nextErrors.fullName = 'Ingresa nombre y apellido.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Correo electrónico no válido.';
    if (form.phone.replace(/\D/g, '').length < 9) nextErrors.phone = 'Teléfono incompleto (mínimo 9 dígitos).';
    if (!form.city.trim()) nextErrors.city = 'Indica tu ciudad actual.';
    if (!form.availability) nextErrors.availability = 'Selecciona disponibilidad.';
    if (form.summary.trim().length < 40) nextErrors.summary = 'Resume tu experiencia en al menos 40 caracteres.';
    if (!form.consent) nextErrors.consent = 'Debes autorizar el tratamiento de datos.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submitApplication = (event) => {
    event.preventDefault();
    if (!selectedJob || !validate()) return;
    const key = 'azulmaris-applications';
    let current = [];

    try {
      const saved = JSON.parse(localStorage.getItem(key) || '[]');
      current = Array.isArray(saved) ? saved : [];
    } catch {
      current = [];
    }

    current.push({
      ...form,
      vacancyId: selectedJob.id,
      vacancyTitle: selectedJob.title,
      createdAt: new Date().toISOString()
    });
    localStorage.setItem(key, JSON.stringify(current));
    setSuccess(`Tu postulación para ${selectedJob.title} fue registrada correctamente.`);
    setForm(initialForm);
    setErrors({});
  };

  return (
    <div className="text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Decorative ambient lights */}
      <div className="absolute top-0 left-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-cyan-500/5 blur-[120px]" />
      <div className="absolute top-[400px] right-10 -z-10 h-[400px] w-[400px] rounded-full bg-rose-500/5 blur-[100px]" />

      <header className="sticky top-0 z-40 border-b border-white/5 bg-slate-950/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="relative group">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-400 to-rose-400 opacity-60 blur transition group-hover:opacity-90" />
              <div className="relative h-11 w-11 rounded-full border border-white/10 bg-slate-900 flex items-center justify-center">
                <Anchor className="h-5 w-5 text-cyan-300" />
              </div>
            </div>
            <div>
              <p className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
                AZULMARIS
                <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-400/20">OPERACIONES</span>
              </p>
              <p className="text-xs text-slate-400">Precision marítima, talento con propósito.</p>
            </div>
          </div>
          <nav className="hidden gap-8 text-sm font-medium text-slate-300 md:flex">
            <a href="#empresa" className="transition hover:text-cyan-400">Empresa</a>
            <a href="#metricas" className="transition hover:text-cyan-400">Impacto</a>
            <a href="#sedes" className="transition hover:text-cyan-400">Sedes</a>
            <a href="#bolsa" className="transition hover:text-cyan-400">Bolsa Laboral</a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="relative mx-auto grid max-w-7xl gap-12 px-6 pt-16 pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/5 px-4 py-1.5 text-xs font-semibold text-cyan-300">
              <ShipWheel className="h-4 w-4 animate-spin-slow text-cyan-400" />
              Exportación marina de alto estándar
            </div>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl leading-[1.1]">
              Operamos con rigor global,<br />
              <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-rose-300 bg-clip-text text-transparent">
                contratamos con mirada humana.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300">
              Azulmaris integra abastecimiento responsable, procesamiento de vanguardia, frío industrial y despacho internacional para abastecer a las cadenas más exigentes de América, Europa y Asia.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#bolsa" className="group rounded-full bg-cyan-400 hover:bg-cyan-300 px-6 py-3 font-semibold text-slate-950 transition flex items-center gap-2">
                Explorar vacantes
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
              <a href="#empresa" className="rounded-full border border-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/5">
                Sobre nosotros
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass rounded-3xl p-6 shadow-glow-cyan border-white/5"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {metrics.map((item, idx) => (
                <div key={item.label} className="rounded-2xl border border-white/5 bg-slate-900/60 p-5 hover:border-cyan-500/20 transition-all duration-300">
                  <p className="text-sm font-semibold text-slate-400">{item.label}</p>
                  <p className="mt-2 text-3xl font-extrabold text-cyan-300 tracking-tight">{item.value}</p>
                  <p className="mt-1 text-xs text-slate-500">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-rose-500/10 bg-rose-500/5 p-5 text-sm">
              <p className="font-semibold text-rose-300 flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Retención de talento 2025: 91%
              </p>
              <p className="mt-2 text-slate-400">
                Liderazgo de planta, programas de capacitación técnica descentralizada y beneficios estructurados para el bienestar de nuestras comunidades costeras.
              </p>
            </div>
          </motion.div>
        </section>

        {/* FEATURES / VALUE PROP */}
        <section id="empresa" className="mx-auto max-w-7xl px-6 py-12 scroll-mt-20">
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                icon: ShipWheel,
                title: 'Cadena Operativa Integrada',
                text: 'Desde la captura responsable y control microbiológico severo en plantas propias, hasta la consolidación a temperatura controlada y despacho aduanero.',
              },
              {
                icon: Sparkles,
                title: 'Excelencia en Calidad',
                text: 'Procesos estrictamente auditados bajo estándares BRCGS, HACCP y certificaciones de sostenibilidad pesquera para mercados asiáticos y occidentales.',
              },
              {
                icon: HeartHandshake,
                title: 'Cultura Sostenible',
                text: 'Fomentamos un entorno de respeto mutuo, seguridad total (cero accidentes) y oportunidades reales de progresión para el personal de campo y administrativo.',
              },
            ].map(({ icon: Icon, title, text }, i) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass rounded-3xl p-6 border-white/5 hover:border-cyan-400/20 hover:-translate-y-1 transition-all duration-300 shadow-sm"
              >
                <div className="inline-flex rounded-xl bg-cyan-500/10 p-3 text-cyan-300">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="mt-5 text-xl font-bold text-white">{title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{text}</p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* METRICS & CAREERS CONTEXT */}
        <section id="metricas" className="mx-auto max-w-7xl px-6 py-12 scroll-mt-20">
          <div className="glass rounded-[2rem] p-8 border-white/5 bg-gradient-to-r from-slate-900/80 via-slate-950/80 to-slate-900/80">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">DESARROLLO INTERNO</p>
                <h2 className="mt-2 text-3xl font-extrabold text-white">Donde tu crecimiento impulsa la industria.</h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-slate-400">
                La exigencia técnica y operacional de exportar al mundo la traducimos en líneas de carrera claras, capacitaciones especializadas y un ambiente laboral seguro.
              </p>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'Talento local', val: '86%', desc: 'De plazas ocupadas por personal local.' },
                { label: 'Promociones', val: '34 roles', desc: 'Promovidos en mandos medios el último año.' },
                { label: 'Capacitación HSE', val: '97.4%', desc: 'Cumplimiento estricto en seguridad.' },
                { label: 'Movilidad gratis', val: '18 rutas', desc: 'De transporte seguro para operarios.' },
              ].map((item, idx) => (
                <div key={item.label} className="rounded-2xl border border-white/5 bg-slate-950/40 p-5">
                  <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">{item.label}</p>
                  <p className="mt-2 text-2xl font-bold text-white">{item.val}</p>
                  <p className="mt-1 text-xs text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LOCATIONS */}
        <section id="sedes" className="mx-auto max-w-7xl px-6 py-12 scroll-mt-20">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-rose-500/10 p-2 text-rose-300">
                <Building2 className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-extrabold text-white">Nuestras Sedes y Plantas</h2>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {offices.map((office) => (
              <article key={office.city} className="glass rounded-2xl p-5 border-white/5 hover:border-rose-400/20 transition-all duration-300">
                <div className="flex items-center justify-between">
                  <p className="text-lg font-bold text-white">{office.city}</p>
                  <span className="text-[10px] uppercase font-bold text-rose-400 tracking-wider bg-rose-500/10 px-2 py-0.5 rounded">
                    {office.lat}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-400">{office.focus}</p>
                <div className="mt-5 flex items-center gap-2 text-xs text-cyan-300 font-medium">
                  <Users className="h-3.5 w-3.5" />
                  <span>{office.people}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* JOB BOARD */}
        <section id="bolsa" className="mx-auto max-w-7xl px-6 py-16 scroll-mt-20">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">BOLSA LABORAL ACTIVA</p>
              <h2 className="mt-2 text-3xl font-extrabold text-white">Plazas disponibles para mar y soporte técnico</h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-1.5 text-xs text-emerald-300 font-medium self-start lg:self-auto">
              <Users className="h-4 w-4" />
              <span>Tiempo de contratación promedio: 19 días</span>
            </div>
          </div>

          {/* FILTERS */}
          <div className="grid gap-4 rounded-2xl border border-white/5 bg-slate-900/40 p-4 sm:grid-cols-3">
            {[
              { label: 'Área', key: 'area', options: areas },
              { label: 'Ubicación', key: 'location', options: locations },
              { label: 'Tipo de Contrato', key: 'contract', options: contracts },
            ].map((filter) => (
              <div key={filter.key} className="flex flex-col gap-1.5">
                <span className="text-xs text-slate-400 font-semibold px-1">{filter.label}</span>
                <select
                  value={filters[filter.key]}
                  onChange={(event) => setFilters((current) => ({ ...current, [filter.key]: event.target.value }))}
                  className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-sm text-slate-200 focus:border-cyan-400 outline-none transition-all"
                >
                  {filter.options.map((option) => (
                    <option key={option} value={option} className="bg-slate-950">{option}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          {/* MASTER-DETAIL */}
          <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            {/* List Side */}
            <div className="space-y-4">
              {filteredJobs.length === 0 ? (
                <div className="glass rounded-2xl p-8 text-center border-white/5">
                  <Briefcase className="mx-auto h-12 w-12 text-slate-600 mb-3" />
                  <p className="text-lg font-bold text-slate-400">Sin vacantes coincidentes</p>
                  <p className="mt-1 text-sm text-slate-500">Prueba cambiando los criterios de filtro arriba.</p>
                </div>
              ) : (
                filteredJobs.map((job) => (
                  <button
                    key={job.id}
                    type="button"
                    onClick={() => setSelectedJobId(job.id)}
                    className={`w-full rounded-2xl border p-5 text-left transition-all duration-300 relative overflow-hidden group ${
                      selectedJob?.id === job.id
                        ? 'border-cyan-400/40 bg-cyan-500/10 shadow-glow-cyan'
                        : 'border-white/5 bg-slate-900/40 hover:border-white/10 hover:bg-slate-900/60'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-white/5 px-2 py-0.5 text-[10px] font-bold text-slate-400 tracking-wider">
                          {job.id}
                        </span>
                        <span className="rounded bg-cyan-500/10 px-2 py-0.5 text-[10px] font-semibold text-cyan-300 border border-cyan-500/10">
                          {job.area}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-medium">{job.contract}</span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {job.title}
                    </h3>

                    <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock3 className="h-3.5 w-3.5 text-rose-400" />
                        {job.schedule}
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-slate-400 line-clamp-2">
                      {job.summary}
                    </p>
                  </button>
                ))
              )}
            </div>

            {/* Details Side */}
            <div className="glass rounded-2xl p-6 border-white/5 relative self-start lg:sticky lg:top-24">
              <AnimatePresence mode="wait">
                {selectedJob ? (
                  <motion.div
                    key={selectedJob.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex flex-col gap-4 border-b border-white/5 pb-5 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs uppercase font-bold tracking-wider text-cyan-400">
                            {selectedJob.area}
                          </span>
                          <span className="h-1 w-1 rounded-full bg-slate-700" />
                          <span className="text-xs text-slate-400">{selectedJob.location}</span>
                        </div>
                        <h3 className="mt-2 text-2xl font-extrabold text-white leading-tight">
                          {selectedJob.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate-300">
                          {selectedJob.summary}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setDrawerOpen(true);
                          setSuccess('');
                        }}
                        className="rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-semibold px-5 py-3 text-sm transition-all shadow-md hover:shadow-cyan-400/20 shrink-0 self-start sm:self-auto flex items-center gap-2"
                      >
                        Postular ahora
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-xl bg-slate-900/60 p-4 border border-white/5">
                        <p className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-3">Responsabilidades</p>
                        <ul className="space-y-2 text-xs text-slate-300">
                          {selectedJob.responsibilities.map((item, idx) => (
                            <li key={idx} className="flex gap-2 items-start">
                              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl bg-slate-900/60 p-4 border border-white/5">
                        <p className="text-xs font-bold uppercase tracking-wider text-rose-400 mb-3">Requisitos</p>
                        <ul className="space-y-2 text-xs text-slate-300">
                          {selectedJob.requirements.map((item, idx) => (
                            <li key={idx} className="flex gap-2 items-start">
                              <span className="h-1.5 w-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl bg-slate-900/60 p-4 border border-white/5">
                        <p className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-3">Beneficios del rol</p>
                        <ul className="space-y-2 text-xs text-slate-300">
                          {selectedJob.perks.map((item, idx) => (
                            <li key={idx} className="flex gap-2 items-start">
                              <span className="h-1.5 w-1.5 rounded-full bg-teal-400 mt-1.5 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl bg-slate-900/60 p-4 border border-white/5">
                        <p className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">Proceso de Selección</p>
                        <ol className="space-y-2 text-xs text-slate-300">
                          {selectedJob.process.map((item, idx) => (
                            <li key={idx} className="flex gap-2 items-center">
                              <span className="h-5 w-5 rounded-full bg-slate-800 text-[10px] font-bold text-amber-300 flex items-center justify-center shrink-0 border border-slate-700">
                                {idx + 1}
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    <div className="mt-5 rounded-xl border border-emerald-500/10 bg-emerald-500/5 p-4">
                      <p className="text-xs font-bold uppercase text-emerald-400 tracking-wider">Beneficios Corporativos Generales</p>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2 text-xs text-slate-300">
                        {benefits.map((benefit, i) => (
                          <li key={i} className="flex gap-2 items-start">
                            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex h-64 items-center justify-center text-center text-slate-500">
                    <p className="text-sm">Selecciona una vacante de la lista para ver todos sus detalles operativos.</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </main>

      {/* DRAWER POSTULACIONES */}
      <AnimatePresence>
        {drawerOpen && selectedJob && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm"
            />

            {/* Sidebar Content */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative h-full w-full max-w-xl overflow-y-auto border-l border-white/5 bg-slate-950 p-6 sm:p-8 shadow-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-cyan-400">Postulación activa</p>
                    <h3 className="mt-1 text-xl font-extrabold text-white">{selectedJob.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="rounded-lg border border-white/10 p-2 text-slate-400 hover:text-white hover:bg-white/5 transition-all"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {success ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-8 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6 text-center"
                  >
                    <div className="mx-auto h-16 w-16 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20 mb-4">
                      <Check className="h-8 w-8" />
                    </div>
                    <h4 className="text-lg font-bold text-white">¡Envío Exitoso!</h4>
                    <p className="mt-2 text-sm text-slate-300">{success}</p>
                    <p className="mt-4 text-xs text-slate-400">Nuestro equipo de Talento y Cultura revisará tu perfil en un plazo estimado de 3 días laborables.</p>
                    <button
                      type="button"
                      onClick={() => setSuccess('')}
                      className="mt-6 rounded-xl border border-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/5"
                    >
                      Enviar otra postulación
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={submitApplication} className="mt-6 space-y-4">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5 text-cyan-400" /> Nombre completo
                      </label>
                      <input
                        value={form.fullName}
                        onChange={(event) => setForm({ ...form, fullName: event.target.value })}
                        placeholder="Ej. Juan Pérez Ramos"
                        className={`w-full rounded-xl border bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-cyan-400 ${
                          errors.fullName ? 'border-rose-500/60 focus:border-rose-500' : 'border-white/10'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="text-xs text-rose-400 flex items-center gap-1"><AlertCircle className="h-3 w-3" />{errors.fullName}</p>
                      )}
                    </div>

                    {/* Email and Phone */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                          <Mail className="h-3.5 w-3.5 text-cyan-400" /> Correo electrónico
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(event) => setForm({ ...form, email: event.target.value })}
                          placeholder="juan.perez@email.com"
                          className={`w-full rounded-xl border bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-cyan-400 ${
                            errors.email ? 'border-rose-500/60 focus:border-rose-500' : 'border-white/10'
                          }`}
                        />
                        {errors.email && (
                          <p className="text-xs text-rose-400 flex items-center gap-1"><AlertCircle className="h-3 w-3" />{errors.email}</p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                          <Phone className="h-3.5 w-3.5 text-cyan-400" /> Teléfono
                        </label>
                        <input
                          value={form.phone}
                          onChange={(event) => setForm({ ...form, phone: event.target.value })}
                          placeholder="999888777"
                          className={`w-full rounded-xl border bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-cyan-400 ${
                            errors.phone ? 'border-rose-500/60 focus:border-rose-500' : 'border-white/10'
                          }`}
                        />
                        {errors.phone && (
                          <p className="text-xs text-rose-400 flex items-center gap-1"><AlertCircle className="h-3 w-3" />{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    {/* City and Availability */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-cyan-400" /> Ciudad de residencia
                        </label>
                        <input
                          value={form.city}
                          onChange={(event) => setForm({ ...form, city: event.target.value })}
                          placeholder="Ej. Paita"
                          className={`w-full rounded-xl border bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-cyan-400 ${
                            errors.city ? 'border-rose-500/60 focus:border-rose-500' : 'border-white/10'
                          }`}
                        />
                        {errors.city && (
                          <p className="text-xs text-rose-400 flex items-center gap-1"><AlertCircle className="h-3 w-3" />{errors.city}</p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-cyan-400" /> Disponibilidad de ingreso
                        </label>
                        <select
                          value={form.availability}
                          onChange={(event) => setForm({ ...form, availability: event.target.value })}
                          className={`w-full rounded-xl border bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-cyan-400 ${
                            errors.availability ? 'border-rose-500/60 focus:border-rose-500 font-semibold' : 'border-white/10'
                          }`}
                        >
                          <option value="" className="bg-slate-950">Seleccionar</option>
                          <option className="bg-slate-950">Inmediata</option>
                          <option className="bg-slate-950">15 días</option>
                          <option className="bg-slate-950">30 días</option>
                          <option className="bg-slate-950">45 días o más</option>
                        </select>
                        {errors.availability && (
                          <p className="text-xs text-rose-400 flex items-center gap-1"><AlertCircle className="h-3 w-3" />{errors.availability}</p>
                        )}
                      </div>
                    </div>

                    {/* Summary */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                        Resumen profesional
                      </label>
                      <textarea
                        value={form.summary}
                        onChange={(event) => setForm({ ...form, summary: event.target.value })}
                        rows={4}
                        placeholder="Resume tu experiencia técnica en frío, logística, empaque o roles administrativos (mínimo 40 caracteres)."
                        className={`w-full rounded-xl border bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-cyan-400 ${
                          errors.summary ? 'border-rose-500/60 focus:border-rose-500' : 'border-white/10'
                        }`}
                      />
                      {errors.summary && (
                        <p className="text-xs text-rose-400 flex items-center gap-1"><AlertCircle className="h-3 w-3" />{errors.summary}</p>
                      )}
                    </div>

                    {/* Consent */}
                    <div className="space-y-2">
                      <label className="flex items-start gap-3 rounded-xl border border-white/5 bg-slate-900/40 p-4 text-xs text-slate-300 cursor-pointer hover:bg-slate-900/60 transition-colors">
                        <input
                          type="checkbox"
                          checked={form.consent}
                          onChange={(event) => setForm({ ...form, consent: event.target.checked })}
                          className="mt-0.5 h-4 w-4 rounded border-white/10 bg-slate-950 text-cyan-400 focus:ring-0 focus:ring-offset-0"
                        />
                        <span>Autorizo el tratamiento de mis datos personales para fines exclusivos de evaluación y selección en Azulmaris.</span>
                      </label>
                      {errors.consent && (
                        <p className="text-xs text-rose-400 flex items-center gap-1"><AlertCircle className="h-3 w-3" />{errors.consent}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-xl bg-cyan-400 hover:bg-cyan-300 py-3 text-slate-950 font-bold text-sm shadow-md hover:shadow-cyan-400/20 transition-all flex items-center justify-center gap-2"
                    >
                      Enviar Postulación
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>

              <div className="mt-8 text-center text-[10px] text-slate-500 border-t border-white/5 pt-4">
                Protección de Datos: Conforme a la Ley N° 29733 de Protección de Datos Personales.
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
