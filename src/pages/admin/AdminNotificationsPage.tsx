import React, { useState, useEffect } from "react";
import { getNotifications, createNotification as apiCreateNotification } from "../../lib/api";
import { toast } from "sonner";

interface Notification {
  id: string;
  title: string;
  message: string;
  createdAt: string;
}

export const AdminNotificationsPage: React.FC = () => {
  const [list, setList] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const data = await getNotifications();
      setList(data);
    } catch (error: any) {
      toast.error("Failed to fetch notifications: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNotification = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await apiCreateNotification({ title, message });
      toast.success("Notification sent successfully");
      setTitle("");
      setMessage("");
      await fetchNotifications(); // Refresh the list
    } catch (error: any) {
      toast.error("Failed to send notification: " + error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 text-sm">
      <h2 className="text-lg font-semibold text-shell">
        Notifications
      </h2>

      <form
        onSubmit={handleCreateNotification}
        className="space-y-3 rounded-2xl bg-ink-soft p-4"
      >
        <div>
          <label className="mb-1 block text-xs font-semibold text-shell/80">
            Title
          </label>
          <input
            className="w-full rounded-full border border-ink-soft bg-ink px-3 py-2 text-xs text-shell outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-shell/80">
            Message
          </label>
          <textarea
            className="w-full rounded-2xl border border-ink-soft bg-ink px-3 py-2 text-xs text-shell outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-shell hover:bg-primary-light disabled:opacity-50"
        >
          {submitting ? "Sending..." : "Send to Users"}
        </button>
      </form>

      <div className="rounded-2xl bg-ink-soft p-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-shell/60">
          Sent notifications
        </p>
        <div className="space-y-2">
          {loading ? (
            <p className="text-xs text-shell/60">Loading notifications...</p>
          ) : (
            <>
              {list.map((n) => (
                <div
                  key={n.id}
                  className="rounded-xl bg-ink px-3 py-2 text-xs"
                >
                  <p className="font-semibold text-shell">{n.title}</p>
                  <p className="text-shell/80">{n.message}</p>
                  <p className="mt-1 text-[10px] text-shell/50">
                    {new Date(n.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
              {!list.length && (
                <p className="text-xs text-shell/60">
                  No notifications yet.
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};