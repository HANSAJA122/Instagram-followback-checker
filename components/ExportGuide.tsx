import { ExternalLink, CheckCircle2, AlertTriangle, ShieldCheck, Info } from 'lucide-react';

export function ExportGuide() {
  const steps = [
    "Open Instagram or Meta Accounts Center",
    "Go to \"Your information and permissions\"",
    "Choose \"Export your information\"",
    "Select your Instagram account",
    "Choose \"Export to device\"",
    "Select JSON or HTML format (Important!)",
    "Select \"Followers and following\" data",
    "Date range: All time",
    "Start export and wait for the email",
    "Download the ZIP file and upload it here"
  ];

  return (
    <section id="export-guide" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How to Get Your Data</h2>
          <p className="text-slate-400 text-lg">Follow these steps to safely export your data from Instagram.</p>
        </div>

        <div className="bg-[var(--color-card)] border border-[var(--color-card-border)] rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 blur-[100px] rounded-full" />
          
          <div className="grid md:grid-cols-2 gap-12 relative z-10">
            <div>
              <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                Step-by-Step Guide
              </h3>
              <ul className="space-y-4">
                {steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                      <span className="text-primary text-xs font-bold">{idx + 1}</span>
                    </div>
                    <span className="text-slate-300">{step}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-start gap-3 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-blue-200/80">
                  For best accuracy, choose <strong>JSON</strong> when downloading your Instagram export. HTML format is supported as a backup.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <ShieldCheck className="w-8 h-8 text-emerald-400 mb-4" />
                <h4 className="text-lg font-medium text-white mb-2">Secure Export</h4>
                <p className="text-sm text-slate-400 mb-6">
                  For your privacy and safety, this website never logs into your Instagram account. You must request the data yourself.
                </p>
                <a
                  href="https://accountscenter.instagram.com/info_and_permissions/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 bg-white text-black hover:bg-slate-200 rounded-xl font-medium transition-colors"
                >
                  Open Accounts Center
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-6 flex items-start gap-4">
                <AlertTriangle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="text-amber-400 font-medium mb-1">Processing Time</h4>
                  <p className="text-sm text-amber-200/70 leading-relaxed">
                    Instagram may take some time (minutes to hours) to prepare your export. Come back here after downloading the ZIP file.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

