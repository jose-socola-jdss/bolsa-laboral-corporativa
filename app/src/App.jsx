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
    const current = JSON.parse(localStorage.getItem(key) || '[]');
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
    <div className="min-h-screen" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>

      {/* ═══════════════════════ NAVIGATION ═══════════════════════ */}
      <header className="nav-bar">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3 select-none">
            <svg viewBox="0 0 24 24" style={{ width: 32, height: 32 }} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              {/* Double wave / coastal export isotype */}
              <path d="M2 12c3-2.5 6-2.5 9 0s6 2.5 9 0" stroke="var(--ocean)" />
              <path d="M2 17c3-2.5 6-2.5 9 0s6 2.5 9 0" stroke="var(--navy)" />
              <path d="M12 3v6l-3-2M12 9l3-2" stroke="var(--ocean)" />
            </svg>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-bold tracking-tight" style={{ color: 'var(--text-dark)', fontFamily: "'Inter', system-ui, sans-serif", fontWeight: 800 }}>
                  AZULMARIS
                </span>
                <span className="badge badge-ocean text-[9px]" style={{ fontWeight: 700, padding: '2px 6px', background: 'var(--ocean)', color: '#fff', borderRadius: 4 }}>
                  EXPORT
                </span>
              </div>
              <p className="text-[10px]" style={{ color: 'var(--slate)', margin: '2px 0 0', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Acuicultura y Exportación Marina
              </p>
            </div>
          </div>
          <nav className="hidden gap-8 md:flex">
            <a href="#empresa" className="nav-link">Empresa</a>
            <a href="#metricas" className="nav-link">Impacto</a>
            <a href="#sedes" className="nav-link">Sedes</a>
            <a href="#bolsa" className="nav-link">Bolsa Laboral</a>
          </nav>
        </div>
      </header>

      <main>
        {/* ═══════════════════════ HERO SECTION ═══════════════════════ */}
        <section className="hero-section">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 pt-20 pb-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div
                className="mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold"
                style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.9)', border: '1px solid rgba(255,255,255,0.15)' }}
              >
                <ShipWheel className="h-4 w-4" />
                Exportación marina de alto estándar
              </div>
              <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl" style={{ lineHeight: 1.1 }}>
                Operamos con rigor global,<br />
                <span style={{ color: '#93c5fd' }}>
                  contratamos con mirada humana.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.75)' }}>
                Azulmaris integra abastecimiento responsable, procesamiento de vanguardia, frío industrial y despacho internacional para abastecer a las cadenas más exigentes de América, Europa y Asia.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#bolsa" className="btn-primary group">
                  Explorar vacantes
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>
                <a href="#empresa" className="btn-secondary">
                  Sobre nosotros
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                {metrics.map((item, idx) => (
                  <div key={item.label} className="metric-card">
                    <p className="text-sm font-semibold" style={{ color: 'rgba(255,255,255,0.6)' }}>{item.label}</p>
                    <p className="mt-2 text-3xl font-extrabold text-white tracking-tight">{item.value}</p>
                    <p className="mt-1 text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{item.desc}</p>
                  </div>
                ))}
              </div>
              <div className="highlight-box mt-6 text-sm">
                <p className="font-semibold flex items-center gap-2" style={{ color: '#fbbf24' }}>
                  <Sparkles className="h-4 w-4" />
                  Retención de talento 2025: 91%
                </p>
                <p className="mt-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  Liderazgo de planta, programas de capacitación técnica descentralizada y beneficios estructurados para el bienestar de nuestras comunidades costeras.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════ FEATURES / VALUE PROP ═══════════════════════ */}
        <section id="empresa" className="section-white scroll-mt-20">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-12 text-center"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--ocean)' }}>
                NUESTRA PROPUESTA
              </p>
              <h2 className="mt-3 text-3xl font-extrabold" style={{ color: 'var(--text-dark)' }}>
                Excelencia en cada eslabón de la cadena
              </h2>
            </motion.div>
            <div className="grid gap-8 lg:grid-cols-3">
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
                  className="feature-card"
                >
                  <div
                    className="inline-flex rounded-lg p-3"
                    style={{ background: '#dbeafe', color: 'var(--ocean)' }}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 text-xl font-bold" style={{ color: 'var(--text-dark)' }}>{title}</h2>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════ METRICS & CAREERS CONTEXT ═══════════════════════ */}
        <section id="metricas" className="section-navy scroll-mt-20">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: '#93c5fd' }}>DESARROLLO INTERNO</p>
                <h2 className="mt-2 text-3xl font-extrabold text-white">Donde tu crecimiento impulsa la industria.</h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
                La exigencia técnica y operacional de exportar al mundo la traducimos en líneas de carrera claras, capacitaciones especializadas y un ambiente laboral seguro.
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'Talento local', val: '86%', desc: 'De plazas ocupadas por personal local.' },
                { label: 'Promociones', val: '34 roles', desc: 'Promovidos en mandos medios el último año.' },
                { label: 'Capacitación HSE', val: '97.4%', desc: 'Cumplimiento estricto en seguridad.' },
                { label: 'Movilidad gratis', val: '18 rutas', desc: 'De transporte seguro para operarios.' },
              ].map((item, idx) => (
                <div key={item.label} className="navy-metric">
                  <p className="text-xs uppercase tracking-wider font-semibold" style={{ color: 'rgba(255,255,255,0.5)' }}>{item.label}</p>
                  <p className="mt-2 text-2xl font-bold text-white">{item.val}</p>
                  <p className="mt-1 text-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════ LOCATIONS ═══════════════════════ */}
        <section id="sedes" className="section-sand scroll-mt-20">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-10 flex items-center gap-3"
            >
              <div
                className="rounded-lg p-2.5"
                style={{ background: 'var(--navy)', color: 'white' }}
              >
                <Building2 className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-extrabold" style={{ color: 'var(--text-dark)' }}>Nuestras Sedes y Plantas</h2>
            </motion.div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {offices.map((office) => (
                <motion.article
                  key={office.city}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="office-card"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-bold" style={{ color: 'var(--text-dark)' }}>{office.city}</p>
                    <span className="badge badge-sand text-[10px] uppercase tracking-wider">
                      {office.lat}
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{office.focus}</p>
                  <div className="mt-5 flex items-center gap-2 text-xs font-medium" style={{ color: 'var(--ocean)' }}>
                    <Users className="h-3.5 w-3.5" />
                    <span>{office.people}</span>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════ JOB BOARD ═══════════════════════ */}
        <section id="bolsa" className="section-white scroll-mt-20">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--ocean)' }}>BOLSA LABORAL ACTIVA</p>
                <h2 className="mt-2 text-3xl font-extrabold" style={{ color: 'var(--text-dark)' }}>Plazas disponibles para mar y soporte técnico</h2>
              </div>
              <div className="badge badge-success self-start lg:self-auto py-2 px-4 text-xs">
                <Users className="h-4 w-4" />
                <span>Tiempo de contratación promedio: 19 días</span>
              </div>
            </div>

            {/* FILTERS */}
            <div className="filter-bar grid gap-4 sm:grid-cols-3">
              {[
                { label: 'Área', key: 'area', options: areas },
                { label: 'Ubicación', key: 'location', options: locations },
                { label: 'Tipo de Contrato', key: 'contract', options: contracts },
              ].map((filter) => (
                <div key={filter.key} className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold px-1" style={{ color: 'var(--text-muted)' }}>{filter.label}</span>
                  <select
                    value={filters[filter.key]}
                    onChange={(event) => setFilters((current) => ({ ...current, [filter.key]: event.target.value }))}
                    className="filter-select"
                  >
                    {filter.options.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>

            {/* MASTER-DETAIL */}
            <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              {/* List Side */}
              <div className="space-y-4">
                {filteredJobs.length === 0 ? (
                  <div className="card p-8 text-center">
                    <Briefcase className="mx-auto h-12 w-12 mb-3" style={{ color: 'var(--border-medium)' }} />
                    <p className="text-lg font-bold" style={{ color: 'var(--slate)' }}>Sin vacantes coincidentes</p>
                    <p className="mt-1 text-sm" style={{ color: 'var(--slate-light)' }}>Prueba cambiando los criterios de filtro arriba.</p>
                  </div>
                ) : (
                  filteredJobs.map((job) => (
                    <button
                      key={job.id}
                      type="button"
                      onClick={() => setSelectedJobId(job.id)}
                      className={`job-card ${selectedJob?.id === job.id ? 'job-card-active' : ''}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="badge badge-navy">{job.id}</span>
                          <span className="badge badge-ocean">{job.area}</span>
                        </div>
                        <span className="text-[11px] font-medium" style={{ color: 'var(--slate)' }}>{job.contract}</span>
                      </div>

                      <h3
                        className="mt-3 text-base font-bold transition-colors"
                        style={{ color: selectedJob?.id === job.id ? 'var(--ocean)' : 'var(--text-dark)' }}
                      >
                        {job.title}
                      </h3>

                      <div className="mt-3 flex flex-wrap gap-4 text-xs" style={{ color: 'var(--text-muted)' }}>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" style={{ color: 'var(--ocean)' }} />
                          {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock3 className="h-3.5 w-3.5" style={{ color: 'var(--navy)' }} />
                          {job.schedule}
                        </span>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed line-clamp-2" style={{ color: 'var(--text-muted)' }}>
                        {job.summary}
                      </p>
                    </button>
                  ))
                )}
              </div>

              {/* Details Side */}
              <div className="detail-panel self-start lg:sticky lg:top-24">
                <AnimatePresence mode="wait">
                  {selectedJob ? (
                    <motion.div
                      key={selectedJob.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-start sm:justify-between" style={{ borderColor: 'var(--border-light)' }}>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs uppercase font-bold tracking-wider" style={{ color: 'var(--ocean)' }}>
                              {selectedJob.area}
                            </span>
                            <span className="h-1 w-1 rounded-full" style={{ background: 'var(--border-medium)' }} />
                            <span className="text-xs" style={{ color: 'var(--slate)' }}>{selectedJob.location}</span>
                          </div>
                          <h3 className="mt-2 text-2xl font-extrabold leading-tight" style={{ color: 'var(--text-dark)' }}>
                            {selectedJob.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                            {selectedJob.summary}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setDrawerOpen(true);
                            setSuccess('');
                          }}
                          className="btn-primary shrink-0 self-start sm:self-auto"
                        >
                          Postular ahora
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        <div className="detail-box">
                          <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--ocean)' }}>Responsabilidades</p>
                          <ul className="space-y-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                            {selectedJob.responsibilities.map((item, idx) => (
                              <li key={idx} className="flex gap-2 items-start">
                                <span className="dot dot-ocean" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="detail-box">
                          <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--navy)' }}>Requisitos</p>
                          <ul className="space-y-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                            {selectedJob.requirements.map((item, idx) => (
                              <li key={idx} className="flex gap-2 items-start">
                                <span className="dot dot-navy" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="detail-box">
                          <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--success)' }}>Beneficios del rol</p>
                          <ul className="space-y-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                            {selectedJob.perks.map((item, idx) => (
                              <li key={idx} className="flex gap-2 items-start">
                                <span className="dot dot-success" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="detail-box">
                          <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--warning)' }}>Proceso de Selección</p>
                          <ol className="space-y-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                            {selectedJob.process.map((item, idx) => (
                              <li key={idx} className="flex gap-2 items-center">
                                <span className="step-circle">{idx + 1}</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>

                      <div className="mt-5 info-box">
                        <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--success)' }}>Beneficios Corporativos Generales</p>
                        <ul className="mt-3 grid gap-2 sm:grid-cols-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                          {benefits.map((benefit, i) => (
                            <li key={i} className="flex gap-2 items-start">
                              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" style={{ color: 'var(--success)' }} />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="flex h-64 items-center justify-center text-center" style={{ color: 'var(--slate)' }}>
                      <p className="text-sm">Selecciona una vacante de la lista para ver todos sus detalles operativos.</p>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 text-center text-sm border-t" style={{ borderColor: 'var(--border-light)', backgroundColor: '#fff' }}>
        <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p style={{ color: 'var(--text-muted)' }}>&copy; {new Date().getFullYear()} Azulmaris Export. Todos los derechos reservados.</p>
          <div className="footer-dev">
            <span>Desarrollado por</span>
            <a href="https://jose-socola-jdss.github.io/blyp/" className="footer-logo-link" aria-label="Ir a Blyp">
              <img src="./blyp_logotipo.svg" alt="Blyp Logo" className="footer-logo" />
            </a>
          </div>
        </div>
      </footer>

      {/* ═══════════════════════ DRAWER POSTULACIONES ═══════════════════════ */}
      <AnimatePresence>
        {drawerOpen && selectedJob && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="drawer-overlay"
            />

            {/* Sidebar Content */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="drawer-panel"
            >
              <div>
                <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: 'var(--border-light)' }}>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--ocean)' }}>Postulación activa</p>
                    <h3 className="mt-1 text-xl font-extrabold" style={{ color: 'var(--text-dark)' }}>{selectedJob.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="rounded-lg border p-2 transition-all hover:bg-gray-50"
                    style={{ borderColor: 'var(--border-light)', color: 'var(--slate)' }}
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {success ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="success-box"
                  >
                    <div
                      className="mx-auto h-16 w-16 rounded-full flex items-center justify-center mb-4"
                      style={{ background: '#d1fae5', color: 'var(--success)', border: '1px solid #a7f3d0' }}
                    >
                      <Check className="h-8 w-8" />
                    </div>
                    <h4 className="text-lg font-bold" style={{ color: 'var(--text-dark)' }}>¡Envío Exitoso!</h4>
                    <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>{success}</p>
                    <p className="mt-4 text-xs" style={{ color: 'var(--slate)' }}>Nuestro equipo de Talento y Cultura revisará tu perfil en un plazo estimado de 3 días laborables.</p>
                    <button
                      type="button"
                      onClick={() => setSuccess('')}
                      className="mt-6 rounded-lg border px-4 py-2 text-xs font-semibold transition hover:bg-gray-50"
                      style={{ borderColor: 'var(--border-light)', color: 'var(--text-dark)' }}
                    >
                      Enviar otra postulación
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={submitApplication} className="mt-6 space-y-4">
                    {/* Full Name */}
                    <div className="space-y-1">
                      <label className="form-label">
                        <User className="h-3.5 w-3.5" style={{ color: 'var(--ocean)' }} /> Nombre completo
                      </label>
                      <input
                        value={form.fullName}
                        onChange={(event) => setForm({ ...form, fullName: event.target.value })}
                        placeholder="Ej. Juan Pérez Ramos"
                        className={`form-input ${errors.fullName ? 'form-input-error' : ''}`}
                      />
                      {errors.fullName && (
                        <p className="form-error"><AlertCircle className="h-3 w-3" />{errors.fullName}</p>
                      )}
                    </div>

                    {/* Email and Phone */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1">
                        <label className="form-label">
                          <Mail className="h-3.5 w-3.5" style={{ color: 'var(--ocean)' }} /> Correo electrónico
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(event) => setForm({ ...form, email: event.target.value })}
                          placeholder="juan.perez@email.com"
                          className={`form-input ${errors.email ? 'form-input-error' : ''}`}
                        />
                        {errors.email && (
                          <p className="form-error"><AlertCircle className="h-3 w-3" />{errors.email}</p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <label className="form-label">
                          <Phone className="h-3.5 w-3.5" style={{ color: 'var(--ocean)' }} /> Teléfono
                        </label>
                        <input
                          value={form.phone}
                          onChange={(event) => setForm({ ...form, phone: event.target.value })}
                          placeholder="999888777"
                          className={`form-input ${errors.phone ? 'form-input-error' : ''}`}
                        />
                        {errors.phone && (
                          <p className="form-error"><AlertCircle className="h-3 w-3" />{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    {/* City and Availability */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1">
                        <label className="form-label">
                          <MapPin className="h-3.5 w-3.5" style={{ color: 'var(--ocean)' }} /> Ciudad de residencia
                        </label>
                        <input
                          value={form.city}
                          onChange={(event) => setForm({ ...form, city: event.target.value })}
                          placeholder="Ej. Paita"
                          className={`form-input ${errors.city ? 'form-input-error' : ''}`}
                        />
                        {errors.city && (
                          <p className="form-error"><AlertCircle className="h-3 w-3" />{errors.city}</p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <label className="form-label">
                          <Calendar className="h-3.5 w-3.5" style={{ color: 'var(--ocean)' }} /> Disponibilidad de ingreso
                        </label>
                        <select
                          value={form.availability}
                          onChange={(event) => setForm({ ...form, availability: event.target.value })}
                          className={`form-input ${errors.availability ? 'form-input-error' : ''}`}
                        >
                          <option value="">Seleccionar</option>
                          <option>Inmediata</option>
                          <option>15 días</option>
                          <option>30 días</option>
                          <option>45 días o más</option>
                        </select>
                        {errors.availability && (
                          <p className="form-error"><AlertCircle className="h-3 w-3" />{errors.availability}</p>
                        )}
                      </div>
                    </div>

                    {/* Summary */}
                    <div className="space-y-1">
                      <label className="form-label">
                        Resumen profesional
                      </label>
                      <textarea
                        value={form.summary}
                        onChange={(event) => setForm({ ...form, summary: event.target.value })}
                        rows={4}
                        placeholder="Resume tu experiencia técnica en frío, logística, empaque o roles administrativos (mínimo 40 caracteres)."
                        className={`form-input ${errors.summary ? 'form-input-error' : ''}`}
                      />
                      {errors.summary && (
                        <p className="form-error"><AlertCircle className="h-3 w-3" />{errors.summary}</p>
                      )}
                    </div>

                    {/* Consent */}
                    <div className="space-y-2">
                      <label className="consent-label">
                        <input
                          type="checkbox"
                          checked={form.consent}
                          onChange={(event) => setForm({ ...form, consent: event.target.checked })}
                          className="mt-0.5 h-4 w-4 rounded accent-blue-600"
                        />
                        <span>Autorizo el tratamiento de mis datos personales para fines exclusivos de evaluación y selección en Azulmaris.</span>
                      </label>
                      {errors.consent && (
                        <p className="form-error"><AlertCircle className="h-3 w-3" />{errors.consent}</p>
                      )}
                    </div>

                    <button type="submit" className="btn-submit">
                      Enviar Postulación
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>

              <div className="mt-8 text-center text-[10px] pt-4" style={{ color: 'var(--slate)', borderTop: '1px solid var(--border-light)' }}>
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
