import { useState, useEffect } from "react";
import { Plus, Trash2, ExternalLink, X, Globe, Pencil } from "lucide-react";

const ACCENTS = ["#E8B04B", "#4FD1C5", "#E8B04B", "#4FD1C5"];

const SAMPLE_PROJECTS = [
  {
    id: "s1",
    title: "متجر بروايز",
    url: "brawiz-store.com",
    description: "منصة متجر إلكتروني كاملة بنظام دفع وإدارة مخزون، اتبنت لعميل في مجال الأزياء.",
    stack: ["React", "Node.js", "Stripe"],
    link: "",
  },
  {
    id: "s2",
    title: "لوحة تحكم عيادة",
    url: "clinic-admin.app",
    description: "نظام حجز مواعيد ومتابعة مرضى للعيادات، بواجهة عربية بالكامل.",
    stack: ["Next.js", "Supabase"],
    link: "",
  },
  {
    id: "s3",
    title: "منصة كورسات أونلاين",
    url: "learnify.io",
    description: "منصة تعليمية فيها فيديوهات، اختبارات، وشهادات إتمام تلقائية.",
    stack: ["Vue", "Firebase"],
    link: "",
  },
];

function BrowserDots() {
  return (
    <div className="flex gap-1.5">
      <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#FF5F57" }} />
      <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#FFBD2E" }} />
      <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#28C840" }} />
    </div>
  );
}

function ProjectCard({ project, index, onDelete, onEdit }) {
  const accent = ACCENTS[index % ACCENTS.length];
  return (
    <div
      className="rounded-xl overflow-hidden flex flex-col group relative"
      style={{ background: "#1C1F27", border: "1px solid #2A2E38" }}
    >
      {/* Browser chrome */}
      <div
        className="flex items-center gap-3 px-4 py-3"
        style={{ background: "#20232C", borderBottom: "1px solid #2A2E38" }}
      >
        <BrowserDots />
        <div
          className="flex-1 flex items-center gap-2 rounded-md px-3 py-1.5 truncate"
          style={{ background: "#12141A", border: "1px solid #2A2E38" }}
        >
          <Globe size={12} color="#9297A3" />
          <span
            className="text-xs truncate"
            style={{ color: "#9297A3", fontFamily: "'JetBrains Mono', monospace" }}
          >
            {project.url || "your-project.com"}
          </span>
        </div>
        <div className="hidden group-hover:flex gap-1">
          <button
            onClick={() => onEdit(project)}
            className="p-1.5 rounded-md hover:opacity-80"
            style={{ background: "#12141A" }}
            aria-label="تعديل"
          >
            <Pencil size={13} color="#9297A3" />
          </button>
          <button
            onClick={() => onDelete(project.id)}
            className="p-1.5 rounded-md hover:opacity-80"
            style={{ background: "#12141A" }}
            aria-label="حذف"
          >
            <Trash2 size={13} color="#E15757" />
          </button>
        </div>
      </div>

      {/* Body */}
      <div
        className="px-5 pt-8 pb-6 flex flex-col flex-1"
        style={{
          backgroundImage: `radial-gradient(circle at 15% 15%, ${accent}22, transparent 55%)`,
        }}
      >
        <h3
          className="text-lg font-semibold mb-2"
          style={{ color: "#ECEDF0", fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: "#9297A3" }}>
          {project.description}
        </p>

        {project.stack?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {project.stack.map((tech, i) => (
              <span
                key={i}
                className="text-xs px-2 py-1 rounded"
                style={{
                  color: accent,
                  background: `${accent}1A`,
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium w-fit"
            style={{ color: accent }}
          >
            زيارة المشروع <ExternalLink size={13} />
          </a>
        )}
      </div>
    </div>
  );
}

function ProjectModal({ initial, onSave, onClose }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [url, setUrl] = useState(initial?.url || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [stack, setStack] = useState(initial?.stack?.join(", ") || "");
  const [link, setLink] = useState(initial?.link || "");

  const inputStyle = {
    background: "#12141A",
    border: "1px solid #2A2E38",
    color: "#ECEDF0",
  };

  const handleSubmit = () => {
    if (!title.trim()) return;
    onSave({
      id: initial?.id || `p_${Date.now()}`,
      title: title.trim(),
      url: url.trim(),
      description: description.trim(),
      stack: stack
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      link: link.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-4 z-50"
      style={{ background: "#000000AA" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl p-6"
        style={{ background: "#1C1F27", border: "1px solid #2A2E38" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h3
            className="text-lg font-semibold"
            style={{ color: "#ECEDF0", fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {initial ? "تعديل المنصة" : "إضافة منصة جديدة"}
          </h3>
          <button onClick={onClose} aria-label="إغلاق">
            <X size={18} color="#9297A3" />
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <input
            placeholder="اسم المنصة"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-md px-3 py-2 text-sm outline-none"
            style={inputStyle}
          />
          <input
            placeholder="الرابط اللي هيظهر في العنوان (مثال: myproject.com)"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="rounded-md px-3 py-2 text-sm outline-none"
            style={{ ...inputStyle, fontFamily: "'JetBrains Mono', monospace" }}
          />
          <textarea
            placeholder="وصف مختصر للمشروع"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="rounded-md px-3 py-2 text-sm outline-none resize-none"
            style={inputStyle}
          />
          <input
            placeholder="التقنيات المستخدمة، مفصولة بفاصلة (React, Node.js)"
            value={stack}
            onChange={(e) => setStack(e.target.value)}
            className="rounded-md px-3 py-2 text-sm outline-none"
            style={inputStyle}
          />
          <input
            placeholder="لينك المعاينة الحقيقي (اختياري)"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            className="rounded-md px-3 py-2 text-sm outline-none"
            style={inputStyle}
          />
        </div>

        <button
          onClick={handleSubmit}
          className="w-full mt-5 py-2.5 rounded-md text-sm font-semibold"
          style={{ background: "#E8B04B", color: "#12141A" }}
        >
          حفظ
        </button>
      </div>
    </div>
  );
}

export default function WeboMakerPortfolio() {
  const [projects, setProjects] = useState(SAMPLE_PROJECTS);
  const [loaded, setLoaded] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get("webo-maker-projects", false);
        if (res?.value) {
          setProjects(JSON.parse(res.value));
        }
      } catch (e) {
        // no saved data yet, keep sample projects
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  const persist = async (next) => {
    setProjects(next);
    try {
      await window.storage.set("webo-maker-projects", JSON.stringify(next), false);
    } catch (e) {
      console.error("تعذر الحفظ", e);
    }
  };

  const handleSave = (project) => {
    const exists = projects.some((p) => p.id === project.id);
    const next = exists
      ? projects.map((p) => (p.id === project.id ? project : p))
      : [...projects, project];
    persist(next);
    setModalOpen(false);
    setEditing(null);
  };

  const handleDelete = (id) => {
    persist(projects.filter((p) => p.id !== id));
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen w-full"
      style={{ background: "#12141A", fontFamily: "'Inter', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
      `}</style>

      {/* Nav */}
      <nav
        className="flex items-center justify-between px-6 md:px-10 py-5"
        style={{ borderBottom: "1px solid #20232C" }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-md flex items-center justify-center"
            style={{ background: "#E8B04B" }}
          >
            <Globe size={16} color="#12141A" />
          </div>
          <span
            className="font-semibold text-lg"
            style={{ color: "#ECEDF0", fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Webo Maker
          </span>
        </div>
        <button
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
          className="flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-md"
          style={{ background: "#E8B04B", color: "#12141A" }}
        >
          <Plus size={15} />
          منصة جديدة
        </button>
      </nav>

      {/* Hero */}
      <header className="px-6 md:px-10 pt-16 pb-14 max-w-3xl">
        <div
          className="inline-flex items-center gap-2 rounded-md px-3 py-1.5 mb-6"
          style={{ background: "#1C1F27", border: "1px solid #2A2E38" }}
        >
          <BrowserDots />
          <span
            className="text-xs"
            style={{ color: "#9297A3", fontFamily: "'JetBrains Mono', monospace" }}
          >
            webomaker.com/work
          </span>
        </div>
        <h1
          className="text-4xl md:text-5xl font-bold leading-tight mb-4"
          style={{ color: "#ECEDF0", fontFamily: "'Space Grotesk', sans-serif" }}
        >
          كل منصة بنيتها، هنا.
        </h1>
        <p className="text-base md:text-lg leading-relaxed" style={{ color: "#9297A3" }}>
          مجموعة المواقع والمنصات اللي اتعملت باهتمام بالتفاصيل، من الفكرة لحد ما بقت شغالة على الإنترنت.
        </p>
      </header>

      {/* Projects grid */}
      <main className="px-6 md:px-10 pb-20">
        {!loaded ? (
          <p style={{ color: "#9297A3" }} className="text-sm">
            بيتم تحميل الشغل...
          </p>
        ) : projects.length === 0 ? (
          <div
            className="rounded-xl p-10 text-center"
            style={{ background: "#1C1F27", border: "1px dashed #2A2E38" }}
          >
            <p style={{ color: "#9297A3" }} className="mb-4">
              لسه مفيش منصات مضافة. ابدأ بإضافة أول شغل ليك.
            </p>
            <button
              onClick={() => setModalOpen(true)}
              className="px-4 py-2 rounded-md text-sm font-semibold"
              style={{ background: "#E8B04B", color: "#12141A" }}
            >
              إضافة منصة
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onDelete={handleDelete}
                onEdit={(p) => {
                  setEditing(p);
                  setModalOpen(true);
                }}
              />
            ))}
          </div>
        )}
      </main>

      <footer
        className="px-6 md:px-10 py-6 text-xs text-center"
        style={{ color: "#5C616B", borderTop: "1px solid #20232C" }}
      >
        Webo Maker — الشغل بيتحفظ تلقائي على جهازك
      </footer>

      {modalOpen && (
        <ProjectModal
          initial={editing}
          onSave={handleSave}
          onClose={() => {
            setModalOpen(false);
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}
