import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { Trash2, Edit2, Save, X } from "lucide-react";

export default function NotesPanel({
  monthImageSrc,
  selectedStart,
  selectedEnd,
  notes,
  setNotes,
}) {
  const [newNote, setNewNote] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  // Create unique key for selected range or single date
  const selectedKey =
    selectedStart && selectedEnd
      ? `${selectedStart.toISOString()}-${selectedEnd.toISOString()}`
      : selectedStart
        ? selectedStart.toISOString()
        : null;

  const currentNotes = selectedKey ? notes[selectedKey] || [] : [];

  const addNote = () => {
    if (!newNote.trim() || !selectedKey) return;

    const noteObj = {
      id: Date.now(),
      text: newNote.trim(),
      date: new Date().toISOString(),
    };

    setNotes((prev) => ({
      ...prev,
      [selectedKey]: [...(prev[selectedKey] || []), noteObj],
    }));

    setNewNote("");
  };

  const deleteNote = (id) => {
    setNotes((prev) => ({
      ...prev,
      [selectedKey]: prev[selectedKey].filter((n) => n.id !== id),
    }));
  };

  const startEdit = (id, text) => {
    setEditingId(id);
    setEditText(text);
  };

  const saveEdit = () => {
    if (!editText.trim() || !selectedKey) return;

    setNotes((prev) => ({
      ...prev,
      [selectedKey]: prev[selectedKey].map((n) =>
        n.id === editingId ? { ...n, text: editText.trim() } : n,
      ),
    }));

    setEditingId(null);
    setEditText("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  // Nice label for selected range
  const rangeLabel =
    selectedStart && selectedEnd
      ? `${format(selectedStart, "dd MMM")} – ${format(selectedEnd, "dd MMM yyyy")}`
      : selectedStart
        ? format(selectedStart, "dd MMMM yyyy")
        : "No date selected";

  return (
    <div className="glass relative isolate overflow-hidden rounded-3xl shadow-2xl p-6 md:p-8 sticky top-8 border border-white/25 dark:border-slate-700/40 bg-white/88 dark:bg-slate-900/65 text-slate-900 dark:text-slate-100">
      {monthImageSrc && (
        <img
          src={monthImageSrc}
          alt="Notes background"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      <div className="absolute inset-0 bg-white/50 dark:bg-slate-950/68" />

      <div className="relative">
        <h3 className="text-2xl font-semibold text-slate-950 dark:text-white mb-1">
          Your Notes
        </h3>
        <p className="text-sm text-slate-700 dark:text-slate-100 mb-6">
          {rangeLabel}
        </p>

        {/* Add new note */}
        {selectedKey && (
          <div className="mb-8">
            <textarea
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Write something beautiful for these dates..."
              className="w-full h-28 p-4 rounded-2xl bg-white/88 dark:bg-slate-900/65 border border-slate-200/80 dark:border-slate-500/60 focus:outline-none focus:ring-2 focus:ring-sky-400 resize-y text-slate-950 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-200"
            />
            <button
              onClick={addNote}
              disabled={!newNote.trim()}
              className="mt-3 w-full py-3 bg-gradient-to-r from-slate-700 to-slate-900 dark:from-slate-100 dark:to-slate-300 text-white dark:text-slate-900 rounded-2xl font-medium hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add Note
            </button>
          </div>
        )}

        {/* Notes List */}
        <div className="space-y-4 max-h-[460px] overflow-y-auto pr-2">
          <AnimatePresence>
            {currentNotes.length > 0
              ? currentNotes.map((note) => (
                  <motion.div
                    key={note.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    className="glass p-5 rounded-2xl group border border-white/20 dark:border-slate-600/40 bg-white/90 dark:bg-slate-900/70"
                  >
                    {editingId === note.id ? (
                      <div>
                        <textarea
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          className="w-full p-3 rounded-xl bg-white/92 dark:bg-slate-800/85 border border-slate-200/80 dark:border-slate-600/70 focus:outline-none min-h-[80px] text-slate-950 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-300"
                        />
                        <div className="flex gap-2 mt-3">
                          <button
                            onClick={saveEdit}
                            className="flex-1 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl flex items-center justify-center gap-2 transition-colors"
                          >
                            <Save size={16} /> Save
                          </button>
                          <button
                            onClick={cancelEdit}
                            className="flex-1 py-2 bg-slate-200/80 dark:bg-slate-700/80 rounded-xl hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors text-slate-900 dark:text-slate-50"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p className="text-slate-950 dark:text-white leading-relaxed whitespace-pre-wrap">
                          {note.text}
                        </p>
                        <div className="flex justify-end gap-3 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => startEdit(note.id, note.text)}
                            className="text-slate-500 hover:text-slate-900 dark:text-slate-100 dark:hover:text-white transition-colors"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button
                            onClick={() => deleteNote(note.id)}
                            className="text-red-500 hover:text-red-600 transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </>
                    )}
                  </motion.div>
                ))
              : selectedKey && (
                  <p className="text-center text-slate-700 dark:text-slate-100 py-10">
                    No notes yet for this date/range ✨
                  </p>
                )}
          </AnimatePresence>
        </div>

        {!selectedKey && (
          <div className="text-center py-16 text-slate-700 dark:text-slate-100">
            Select a date or range on the calendar to add notes
          </div>
        )}
      </div>
    </div>
  );
}
