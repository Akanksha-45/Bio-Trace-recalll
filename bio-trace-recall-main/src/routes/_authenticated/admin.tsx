import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { Plus, Trash2, Pencil, ShieldAlert } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Admin console · BioTrace" },
      { name: "description", content: "Issue and manage food recall notices." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

type Recall = {
  id: string;
  recall_number: string;
  product_name: string;
  brand: string;
  category: string;
  batch_codes: string;
  distribution_area: string;
  reason: string;
  hazard_type: string;
  severity: "class_i" | "class_ii" | "class_iii";
  status: "active" | "ongoing" | "completed" | "terminated";
  recall_date: string;
  company_contact: string | null;
  image_url: string | null;
};

const EMPTY: Omit<Recall, "id"> = {
  recall_number: "",
  product_name: "",
  brand: "",
  category: "",
  batch_codes: "",
  distribution_area: "",
  reason: "",
  hazard_type: "",
  severity: "class_ii",
  status: "active",
  recall_date: new Date().toISOString().slice(0, 10),
  company_contact: "",
  image_url: "",
};

function AdminPage() {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [recalls, setRecalls] = useState<Recall[]>([]);
  const [editing, setEditing] = useState<Recall | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    (async () => {
      const { data: userData } = await supabase.auth.getUser();
      const uid = userData.user?.id;
      if (!uid) return;
      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", uid);
      setIsAdmin(!!roles?.some((r) => r.role === "admin"));
    })();
  }, []);

  async function reload() {
    const { data } = await supabase
      .from("recalls")
      .select("*")
      .order("recall_date", { ascending: false });
    setRecalls((data as Recall[]) ?? []);
  }

  useEffect(() => {
    reload();
  }, []);

  async function handleDelete(id: string) {
    if (!confirm("Terminate and remove this recall notice?")) return;
    const { error } = await supabase.from("recalls").delete().eq("id", id);
    if (error) toast.error(error.message);
    else {
      toast.success("Recall removed");
      reload();
    }
  }

  function openNew() {
    setEditing({ id: "", ...EMPTY });
    setOpen(true);
  }
  function openEdit(r: Recall) {
    setEditing(r);
    setOpen(true);
  }

  if (isAdmin === null) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-16 relative z-10">
        <div className="skeleton-shimmer h-40 border border-border glass-card rounded-lg" />
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-16 relative z-10">
        <div className="glass-card rounded-lg border border-border p-10 text-center">
          <ShieldAlert className="h-8 w-8 mx-auto text-class-ii" />
          <p className="label-eyebrow mt-4">Access denied</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            You need the admin role
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            You're signed in, but your account isn't authorized to issue recall
            notices. Ask an existing administrator to grant the{" "}
            <span className="mono">admin</span> role to your user in the
            <span className="mono"> user_roles</span> table.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-10 relative z-10">
      <div className="flex items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="label-eyebrow">Console / Recall management</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Recall notices ({recalls.length})
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Issue new notices, escalate hazard class, and update lifecycle
            status. Changes stream live to the public registry.
          </p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={openNew} className="rounded-sm transition-all duration-200 hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98]">
              <Plus className="h-4 w-4 mr-1.5" /> Issue notice
            </Button>
          </DialogTrigger>
          {editing && (
            <RecallForm
              initial={editing}
              onDone={() => {
                setOpen(false);
                reload();
              }}
            />
          )}
        </Dialog>
      </div>

      <div className="mt-6 glass-card rounded-lg border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left">
            <tr>
              {["Number", "Product", "Class", "Status", "Date", ""].map((h) => (
                <th
                  key={h}
                  className="label-eyebrow px-4 py-3 font-normal text-muted-foreground"
                  style={{ fontSize: 10 }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recalls.map((r) => (
              <tr key={r.id} className="border-t border-border hover:bg-muted/30 transition-colors duration-200">
                <td className="px-4 py-3 mono text-xs">{r.recall_number}</td>
                <td className="px-4 py-3">
                  <div className="font-medium">{r.product_name}</div>
                  <div className="text-xs text-muted-foreground">{r.brand}</div>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-sm px-2 py-0.5 text-[10px] font-semibold tracking-wider ${
                      r.severity === "class_i"
                        ? "bg-class-i text-class-i-foreground"
                        : r.severity === "class_ii"
                          ? "bg-class-ii text-class-ii-foreground"
                          : "bg-class-iii text-class-iii-foreground"
                    }`}
                  >
                    {r.severity.replace("_", " ").toUpperCase()}
                  </span>
                </td>
                <td className="px-4 py-3 mono text-xs uppercase text-muted-foreground">
                  {r.status}
                </td>
                <td className="px-4 py-3 mono text-xs">{r.recall_date}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => openEdit(r)}
                    className="p-1.5 text-muted-foreground hover:text-foreground transition-colors duration-200"
                    aria-label="Edit"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(r.id)}
                    className="p-1.5 text-muted-foreground hover:text-destructive transition-colors duration-200"
                    aria-label="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
            {recalls.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-10 text-center text-sm text-muted-foreground"
                >
                  No recall notices issued yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}

function RecallForm({
  initial,
  onDone,
}: {
  initial: Recall;
  onDone: () => void;
}) {
  const isNew = !initial.id;
  const [form, setForm] = useState<Recall>(initial);
  const [saving, setSaving] = useState(false);

  function set<K extends keyof Recall>(k: K, v: Recall[K]) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        recall_number: form.recall_number,
        product_name: form.product_name,
        brand: form.brand,
        category: form.category,
        batch_codes: form.batch_codes,
        distribution_area: form.distribution_area,
        reason: form.reason,
        hazard_type: form.hazard_type,
        severity: form.severity,
        status: form.status,
        recall_date: form.recall_date,
        company_contact: form.company_contact || null,
        image_url: form.image_url || null,
      };
      if (isNew) {
        const { error } = await supabase.from("recalls").insert(payload);
        if (error) throw error;
        toast.success("Recall notice issued");
      } else {
        const { error } = await supabase
          .from("recalls")
          .update(payload)
          .eq("id", initial.id);
        if (error) throw error;
        toast.success("Recall notice updated");
      }
      onDone();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <DialogContent className="max-w-2xl rounded-sm">
      <DialogHeader>
        <DialogTitle className="font-semibold tracking-tight">
          {isNew ? "Issue new recall notice" : `Edit ${initial.recall_number}`}
        </DialogTitle>
      </DialogHeader>
      <form onSubmit={save} className="grid grid-cols-2 gap-4 mt-2">
        <Field label="Recall number" required>
          <Input
            value={form.recall_number}
            onChange={(e) => set("recall_number", e.target.value)}
            className="rounded-sm mono"
            placeholder="FDA-2026-XXXX"
            required
          />
        </Field>
        <Field label="Recall date" required>
          <Input
            type="date"
            value={form.recall_date}
            onChange={(e) => set("recall_date", e.target.value)}
            className="rounded-sm mono"
            required
          />
        </Field>
        <Field label="Product name" required>
          <Input
            value={form.product_name}
            onChange={(e) => set("product_name", e.target.value)}
            className="rounded-sm"
            required
          />
        </Field>
        <Field label="Brand" required>
          <Input
            value={form.brand}
            onChange={(e) => set("brand", e.target.value)}
            className="rounded-sm"
            required
          />
        </Field>
        <Field label="Category" required>
          <Input
            value={form.category}
            onChange={(e) => set("category", e.target.value)}
            className="rounded-sm"
            placeholder="Dairy, Produce, Seafood…"
            required
          />
        </Field>
        <Field label="Hazard type" required>
          <Input
            value={form.hazard_type}
            onChange={(e) => set("hazard_type", e.target.value)}
            className="rounded-sm"
            placeholder="Microbial — Listeria"
            required
          />
        </Field>
        <Field label="Severity class" required>
          <Select
            value={form.severity}
            onValueChange={(v) => set("severity", v as Recall["severity"])}
          >
            <SelectTrigger className="rounded-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="class_i">Class I — serious/death</SelectItem>
              <SelectItem value="class_ii">Class II — reversible</SelectItem>
              <SelectItem value="class_iii">Class III — unlikely harm</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field label="Status" required>
          <Select
            value={form.status}
            onValueChange={(v) => set("status", v as Recall["status"])}
          >
            <SelectTrigger className="rounded-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="ongoing">Ongoing</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="terminated">Terminated</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field label="Batch codes" required span2>
          <Input
            value={form.batch_codes}
            onChange={(e) => set("batch_codes", e.target.value)}
            className="rounded-sm mono"
            placeholder="Lot #A-123, B-456"
            required
          />
        </Field>
        <Field label="Distribution area" required span2>
          <Input
            value={form.distribution_area}
            onChange={(e) => set("distribution_area", e.target.value)}
            className="rounded-sm"
            placeholder="Nationwide, CA/OR/WA…"
            required
          />
        </Field>
        <Field label="Reason / description" required span2>
          <Textarea
            value={form.reason}
            onChange={(e) => set("reason", e.target.value)}
            className="rounded-sm min-h-[90px]"
            required
          />
        </Field>
        <Field label="Company contact" span2>
          <Input
            value={form.company_contact ?? ""}
            onChange={(e) => set("company_contact", e.target.value)}
            className="rounded-sm mono"
            placeholder="recalls@brand.com | 1-800-…"
          />
        </Field>
        <Field label="Product image URL" span2>
          <Input
            value={form.image_url ?? ""}
            onChange={(e) => set("image_url", e.target.value)}
            className="rounded-sm mono"
            placeholder="https://…/product.jpg"
          />
          {form.image_url && (
            <img
              src={form.image_url}
              alt="preview"
              className="mt-2 h-24 w-24 object-cover border border-border rounded-sm"
            />
          )}
        </Field>
        <DialogFooter className="col-span-2 mt-2">
          <Button type="submit" disabled={saving} className="rounded-sm">
            {saving ? "Saving…" : isNew ? "Issue notice" : "Save changes"}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
}

function Field({
  label,
  children,
  required,
  span2,
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
  span2?: boolean;
}) {
  return (
    <div className={span2 ? "col-span-2" : ""}>
      <Label className="label-eyebrow">
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </Label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}
