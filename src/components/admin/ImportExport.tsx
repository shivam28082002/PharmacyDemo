import { useRef, useState } from 'react';
import { Download, Upload, FileSpreadsheet, CheckCircle2, AlertTriangle } from 'lucide-react';
import type { Medicine } from '@/types';
import { useStore } from '@/context/StoreProvider';
import { useToast } from '@/context/ToastProvider';
import { toCsv, downloadCsv, parseInventoryCsv, sampleImportCsv, type ParsedCsv } from '@/lib/csv';
import { todayIso } from '@/lib/format';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/primitives';

export function ImportExport() {
  const { medicines, importMedicines } = useStore();
  const toast = useToast();
  const fileRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<(ParsedCsv & { source: Medicine[] }) | null>(null);
  const [busy, setBusy] = useState(false);

  const onExport = () => {
    downloadCsv(`aarogya-inventory-${todayIso()}.csv`, toCsv(medicines));
    toast.success(`Exported ${medicines.length} medicines to CSV.`);
  };

  const onSample = () => {
    downloadCsv('aarogya-import-sample.csv', sampleImportCsv());
    toast.info('Downloaded a sample import file.');
  };

  const onPick = () => fileRef.current?.click();

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // allow re-selecting the same file
    if (!file) return;
    try {
      const text = await file.text();
      const result = parseInventoryCsv(text, medicines);
      setPreview({ ...result, source: result.medicines });
    } catch {
      toast.error('Could not read that file. Please upload a .csv file.');
    }
  };

  const confirmImport = async () => {
    if (!preview) return;
    setBusy(true);
    await importMedicines(preview.source);
    setBusy(false);
    toast.success(`Import complete — ${preview.added} added, ${preview.updated} updated.`);
    setPreview(null);
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <input ref={fileRef} type="file" accept=".csv,text/csv" className="hidden" onChange={onFile} />
        <Button variant="secondary" size="sm" onClick={onPick}>
          <Upload size={15} />
          Import CSV
        </Button>
        <Button variant="secondary" size="sm" onClick={onExport}>
          <Download size={15} />
          Export
        </Button>
        <Button variant="ghost" size="sm" onClick={onSample}>
          <FileSpreadsheet size={15} />
          Sample file
        </Button>
      </div>

      <Modal
        open={!!preview}
        onClose={() => setPreview(null)}
        title="Review import"
        description="Confirm the changes before they replace your current catalogue."
        size="lg"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setPreview(null)}>
              Cancel
            </Button>
            <Button onClick={confirmImport} disabled={busy || (preview?.added === 0 && preview?.updated === 0)}>
              {busy ? 'Importing…' : 'Apply import'}
            </Button>
          </div>
        }
      >
        {preview && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-control border border-line bg-emerald2/8 p-4">
                <p className="font-display text-2xl font-bold text-forest">{preview.added}</p>
                <p className="text-sm text-muted">New medicines</p>
              </div>
              <div className="rounded-control border border-line bg-sage/50 p-4">
                <p className="font-display text-2xl font-bold text-ink">{preview.updated}</p>
                <p className="text-sm text-muted">Updated existing</p>
              </div>
            </div>

            {preview.errors.length > 0 ? (
              <div className="rounded-control border border-warning/30 bg-warning/8 p-4">
                <p className="flex items-center gap-2 text-sm font-medium text-warning">
                  <AlertTriangle size={16} />
                  {preview.errors.length} row{preview.errors.length === 1 ? '' : 's'} skipped
                </p>
                <ul className="mt-2 max-h-40 space-y-1 overflow-y-auto text-xs text-muted">
                  {preview.errors.map((err, i) => (
                    <li key={i}>• {err}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="flex items-center gap-2 text-sm text-forest">
                <CheckCircle2 size={16} />
                No errors found in the file.
              </p>
            )}

            <p className="text-xs text-muted">
              Resulting catalogue size: <span className="font-medium text-ink">{preview.source.length}</span>{' '}
              medicines. Match is by <code className="rounded bg-sage px-1">id</code>; rows without a known id are
              added as new.
            </p>
          </div>
        )}
      </Modal>
    </>
  );
}
