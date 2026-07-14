"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { 
  ArrowLeft, 
  Save, 
  Loader2, 
  Bold, 
  Italic, 
  Underline, 
  List, 
  ListOrdered, 
  Heading1, 
  Heading2, 
  Link2, 
  Image as ImageIcon, 
  FileText, 
  Grid,
  Trash2,
  AlertTriangle
} from "lucide-react";

interface Subject {
  id: number;
  name: string;
}

export default function EditConceptTopicPage() {
  const router = useRouter();
  const params = useParams();
  const topicId = params?.id as string;

  const editorRef = useRef<HTMLDivElement>(null);

  // Form states
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [content, setContent] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [uploading, setUploading] = useState(false);

  // Load subject options and topic details
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        // Load subjects
        const subjectsRes = await fetch("/api/admin/concepts");
        const subjectsJson = await subjectsRes.json();
        if (subjectsJson.success) {
          setSubjects(subjectsJson.data);
        }

        // Load specific topic
        const topicRes = await fetch(`/api/admin/concepts/topics/${topicId}`);
        const topicJson = await topicRes.json();
        if (topicJson.success && topicJson.data) {
          const t = topicJson.data;
          setTitle(t.title);
          setSlug(t.slug);
          setSubjectId(String(t.subjectId));
          setContent(t.content);

          // Populate the editor contentEditable
          if (editorRef.current) {
            editorRef.current.innerHTML = t.content;
          }
        } else {
          setError(topicJson.error || "Failed to load topic details.");
        }
      } catch (err) {
        console.error("Error loading edit page data:", err);
        setError("Network error loading data.");
      } finally {
        setLoading(false);
      }
    }
    if (topicId) {
      loadData();
    }
  }, [topicId]);

  // Sync editor change to state
  const handleEditorInput = () => {
    if (editorRef.current) {
      setContent(editorRef.current.innerHTML);
    }
  };

  // Helper to trigger rich text commands
  const executeCommand = (command: string, value: string = "") => {
    document.execCommand(command, false, value);
    handleEditorInput();
  };

  // Insert custom link
  const handleInsertLink = () => {
    const url = prompt("Enter URL link path (e.g. https://google.com):");
    if (url) {
      executeCommand("createLink", url);
    }
  };

  // Insert empty styled table
  const handleInsertTable = () => {
    const tableHtml = `
      <table class="w-full border-collapse my-6">
        <thead>
          <tr class="bg-brand-dark/5 dark:bg-white/5 border border-brand-dark/10 dark:border-white/10">
            <th class="p-3 border font-black uppercase text-xs">Header 1</th>
            <th class="p-3 border font-black uppercase text-xs">Header 2</th>
          </tr>
        </thead>
        <tbody>
          <tr class="border border-brand-dark/10 dark:border-white/10">
            <td class="p-3 border text-xs font-semibold">Cell 1</td>
            <td class="p-3 border text-xs font-semibold">Cell 2</td>
          </tr>
        </tbody>
      </table>
      <p><br></p>
    `;
    executeCommand("insertHTML", tableHtml);
  };

  // Upload file and insert image
  const uploadImageAndInsert = async (file: File) => {
    setUploading(true);
    setError("");
    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = async () => {
        const base64data = reader.result as string;
        const uploadRes = await fetch("/api/admin/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ file: base64data })
        });
        const uploadJson = await uploadRes.json();
        if (uploadJson.success && uploadJson.url) {
          // Focus back to editor
          if (editorRef.current) {
            editorRef.current.focus();
          }
          // Insert image HTML
          const imgHtml = `<img src="${uploadJson.url}" alt="Concept Image" class="rounded-2xl border my-6 max-w-full h-auto mx-auto shadow-md" />`;
          executeCommand("insertHTML", imgHtml);
        } else {
          setError(uploadJson.error || "Failed to upload image.");
        }
      };
    } catch (err) {
      setError("Error uploading image file.");
    } finally {
      setUploading(false);
    }
  };

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await uploadImageAndInsert(file);
    }
  };

  // Handle pasted files (like screenshots or copied formatted text with images)
  const handlePaste = async (e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;

    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf("image") !== -1) {
        e.preventDefault();
        const file = items[i].getAsFile();
        if (file) {
          await uploadImageAndInsert(file);
        }
      }
    }
  };

  // Submit changes
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!title || !slug || !subjectId) {
      setError("Please complete all required form fields.");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch(`/api/admin/concepts/topics/${topicId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          slug,
          content,
          subjectId
        })
      });
      const json = await res.json();
      if (json.success) {
        setSuccess("Concept topic changes saved successfully!");
        setTimeout(() => {
          router.push("/admin/concepts");
        }, 1200);
      } else {
        setError(json.error || "Failed to save topic changes.");
      }
    } catch (err) {
      setError("Database save error.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Header back button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/concepts"
            className="p-3 bg-white/5 border border-white/5 hover:bg-white/10 rounded-2xl transition-all text-white/70 hover:text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-xl md:text-2xl font-heading font-black text-white uppercase tracking-wider">
              Edit Concept Topic
            </h1>
            <p className="text-xs text-white/50 mt-1">
              Refine instructions, upload step images, and format learning pages.
            </p>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={saving || loading}
          className="inline-flex items-center gap-2 px-5 py-3 bg-brand-yellow hover:bg-brand-gold text-brand-dark rounded-xl text-xs uppercase tracking-wider font-black transition-all cursor-pointer shadow-md disabled:opacity-50"
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          Save Topic Changes
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-brand-yellow"></div>
        </div>
      ) : (
        <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ── Left Column: Config inputs ────────────────────────────── */}
          <div className="lg:col-span-4 bg-[#151515] border border-white/5 p-6 rounded-3xl space-y-5 text-xs font-semibold text-white/80">
            <h3 className="text-[10px] text-white/40 uppercase tracking-widest font-black border-b border-white/5 pb-2">
              Topic Configurations
            </h3>

            {error && (
              <div className="p-3 bg-brand-red/10 border border-brand-red/20 text-brand-red rounded-xl font-bold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                {error}
              </div>
            )}
            {success && (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl font-bold">
                {success}
              </div>
            )}

            {/* Subject Selection */}
            <div className="space-y-1">
              <label className="uppercase tracking-wider text-white/50">Subject Classification *</label>
              <select
                value={subjectId}
                onChange={(e) => setSubjectId(e.target.value)}
                required
                className="w-full bg-[#1b222d] border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-yellow font-semibold"
              >
                <option value="">Select Subject</option>
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} Concepts
                  </option>
                ))}
              </select>
            </div>

            {/* Title */}
            <div className="space-y-1">
              <label className="uppercase tracking-wider text-white/50">Topic Title *</label>
              <input
                type="text"
                required
                placeholder="Enter topic title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#1b222d] border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-yellow font-medium"
              />
            </div>

            {/* Slug */}
            <div className="space-y-1">
              <label className="uppercase tracking-wider text-white/50">URL Slug *</label>
              <input
                type="text"
                required
                placeholder="Enter topic slug"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="w-full bg-[#1b222d] border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-yellow font-medium"
              />
            </div>

            {/* Pasting Image Hint */}
            <div className="p-4 bg-white/2 border border-white/5 rounded-2xl text-[11px] text-white/40 leading-relaxed font-sans font-medium">
              💡 <strong>Tip:</strong> You can copy and paste screenshot images directly into the text editor, or drag-and-drop them to upload automatically!
            </div>
          </div>

          {/* ── Right Column: Rich Text WYSIWYG Editor ───────────────── */}
          <div className="lg:col-span-8 space-y-4">
            <h3 className="text-[10px] text-white/40 uppercase tracking-widest font-black border-b border-white/5 pb-2">
              Topic Document Content Editor
            </h3>

            {/* Editor Container with Toolbar */}
            <div className="bg-[#151515] border border-white/5 rounded-3xl overflow-hidden shadow-lg flex flex-col min-h-[500px]">
              
              {/* Toolbar */}
              <div className="p-3 bg-white/2 border-b border-white/5 flex flex-wrap items-center gap-1">
                <button
                  type="button"
                  onClick={() => executeCommand("bold")}
                  className="p-2 hover:bg-white/5 rounded-lg text-white/70 hover:text-white"
                  title="Bold (Ctrl+B)"
                >
                  <Bold className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => executeCommand("italic")}
                  className="p-2 hover:bg-white/5 rounded-lg text-white/70 hover:text-white"
                  title="Italic (Ctrl+I)"
                >
                  <Italic className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => executeCommand("underline")}
                  className="p-2 hover:bg-white/5 rounded-lg text-white/70 hover:text-white"
                  title="Underline (Ctrl+U)"
                >
                  <Underline className="w-4 h-4" />
                </button>
                
                <div className="w-px h-6 bg-white/5 mx-1" />

                <button
                  type="button"
                  onClick={() => executeCommand("formatBlock", "H2")}
                  className="p-2 hover:bg-white/5 rounded-lg text-white/70 hover:text-white font-black text-xs font-heading"
                  title="Heading 2"
                >
                  H2
                </button>
                <button
                  type="button"
                  onClick={() => executeCommand("formatBlock", "H3")}
                  className="p-2 hover:bg-white/5 rounded-lg text-white/70 hover:text-white font-black text-xs font-heading"
                  title="Heading 3"
                >
                  H3
                </button>
                <button
                  type="button"
                  onClick={() => executeCommand("formatBlock", "P")}
                  className="p-2 hover:bg-white/5 rounded-lg text-white/70 hover:text-white text-xs font-bold font-sans"
                  title="Paragraph"
                >
                  P
                </button>

                <div className="w-px h-6 bg-white/5 mx-1" />

                <button
                  type="button"
                  onClick={() => executeCommand("insertUnorderedList")}
                  className="p-2 hover:bg-white/5 rounded-lg text-white/70 hover:text-white"
                  title="Bullet List"
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => executeCommand("insertOrderedList")}
                  className="p-2 hover:bg-white/5 rounded-lg text-white/70 hover:text-white"
                  title="Numbered List"
                >
                  <ListOrdered className="w-4 h-4" />
                </button>

                <div className="w-px h-6 bg-white/5 mx-1" />

                <button
                  type="button"
                  onClick={handleInsertLink}
                  className="p-2 hover:bg-white/5 rounded-lg text-white/70 hover:text-white"
                  title="Insert Hyperlink"
                >
                  <Link2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleInsertTable}
                  className="p-2 hover:bg-white/5 rounded-lg text-white/70 hover:text-white"
                  title="Insert Comparison Table"
                >
                  <Grid className="w-4 h-4" />
                </button>

                {/* Upload Image Input Button */}
                <label className="p-2 hover:bg-white/5 rounded-lg text-white/70 hover:text-white cursor-pointer flex items-center justify-center">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageFileChange}
                    className="hidden"
                    disabled={uploading}
                  />
                  {uploading ? (
                    <Loader2 className="w-4 h-4 animate-spin text-brand-yellow" />
                  ) : (
                    <ImageIcon className="w-4 h-4" />
                  )}
                </label>

                <div className="w-px h-6 bg-white/5 mx-1" />

                <button
                  type="button"
                  onClick={() => executeCommand("removeFormat")}
                  className="p-2 hover:bg-white/5 rounded-lg text-white/70 hover:text-white font-mono text-[10px] font-black"
                  title="Clear formatting"
                >
                  Tx
                </button>
              </div>

              {/* Editable Area */}
              <div 
                ref={editorRef}
                contentEditable
                onInput={handleEditorInput}
                onPaste={handlePaste}
                className="flex-1 p-6 md:p-8 bg-transparent text-white focus:outline-none overflow-y-auto max-h-[600px] min-h-[400px] leading-relaxed font-sans
                  prose prose-sm md:prose-base dark:prose-invert max-w-none
                  prose-h2:text-lg prose-h2:font-heading prose-h2:font-black prose-h2:uppercase prose-h2:border-b prose-h2:border-white/5 prose-h2:pb-1 prose-h2:text-brand-yellow
                  prose-p:text-sm prose-p:font-medium prose-p:leading-relaxed prose-p:my-2
                  prose-ul:list-disc prose-ul:pl-6 prose-ol:list-decimal prose-ol:pl-6
                  prose-table:w-full prose-table:border-collapse prose-table:my-4
                  prose-th:bg-white/5 prose-th:p-2 prose-th:border prose-th:border-white/10 prose-th:text-xs prose-th:font-black
                  prose-td:p-2 prose-td:border prose-td:border-white/10 prose-td:text-xs prose-td:font-medium
                  prose-img:rounded-xl prose-img:border prose-img:border-white/5 prose-img:my-4 prose-img:mx-auto
                "
                style={{ outline: "none" }}
              />
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
