import { useState } from 'react';
import {
  Calendar,
  Download,
  Eye,
  FileBarChart,
  Plus,
  Share2,
  Sparkles,
} from 'lucide-react';
import { toast } from 'sonner';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import { useDemo } from '../../context/DemoContext';
import { reportService } from '../../services/reportService';
import { formatDate, formatNumber } from '../../utils/formatters';

const REPORT_TYPES = ['All', 'Weekly', 'Monthly', 'Audience', 'Video Performance'];

export default function Reports() {
  const { reports, setReports } = useDemo();
  const [typeFilter, setTypeFilter] = useState('All');
  const [previewReport, setPreviewReport] = useState(null);
  const [createOpen, setCreateOpen] = useState(false);

  const [newTitle, setNewTitle] = useState('Custom Channel Intelligence Report');
  const [newType, setNewType] = useState('Weekly');
  const [newDateRange, setNewDateRange] = useState('Last 30 Days');
  const [generating, setGenerating] = useState(false);

  const filteredReports = reports.filter(
    (r) => typeFilter === 'All' || r.type === typeFilter
  );

  const handleDownloadPdf = (report) => {
    const content = [
      `CreatorPulse Report: ${report.title}`,
      `Type: ${report.type}`,
      `Date Range: ${report.dateRange}`,
      `Generated: ${formatDate(report.generatedAt)}`,
      '',
      'Highlights:',
      `- Views: ${formatNumber(report.highlights.views)}`,
      `- Net Subscribers: ${report.highlights.subscriberNet}`,
      `- Engagement Rate: ${report.highlights.engagementRate}`,
      `- Top Video: ${report.highlights.topVideo}`,
      '',
      'AI Insights Summary:',
      report.aiSummary,
    ].join('\n');

    const blob = new Blob([content], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${report.title.toLowerCase().replace(/\s+/g, '-')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Report export downloaded (connect backend PDF service for rendered PDF)');
  };

  const handleShare = (report) => {
    const shareUrl = `${window.location.origin}/reports?id=${report.id}`;
    navigator.clipboard?.writeText(shareUrl);
    toast.success('Report share link copied to clipboard');
  };

  const handleGenerateReport = async (e) => {
    e.preventDefault();
    setGenerating(true);
    try {
      const payload = {
        title: newTitle.trim() || 'Channel Intelligence Summary',
        type: newType,
        dateRange: newDateRange,
        highlights: {
          views: 742900,
          subscriberNet: '+9,640',
          topVideo: 'Spring Boot 3.4 Microservices + Kafka',
          engagementRate: '6.4%',
        },
        aiSummary:
          'Deep-dive backend and AI engineering uploads continue to drive 1.6x higher retention than general commentary.',
        sections: [
          'Executive Channel Summary',
          'Video Engagement & Retention Leaders',
          'Audience Sentiment & Topic Clusters',
          'Recommended Next Uploads',
        ],
      };
      const res = await reportService.generateReport(payload);
      const created = {
        id: `rep_${Date.now()}`,
        status: 'Ready',
        generatedAt: new Date().toISOString(),
        ...payload,
        ...(res.data || {}),
      };
      setReports((prev) => [created, ...prev]);
      setCreateOpen(false);
      toast.success('New intelligence report generated');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        subtitle="Weekly digests, monthly growth summaries, video audits, and AI-generated insights."
        actions={
          <Button size="sm" icon={Plus} onClick={() => setCreateOpen(true)}>
            Generate New Report
          </Button>
        }
      />

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 flex-wrap">
        {REPORT_TYPES.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTypeFilter(t)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              typeFilter === t
                ? 'bg-accent-primary/15 border-accent-primary/40 text-accent-primary'
                : 'bg-bg-card border-border-subtle text-text-secondary hover:text-text-primary'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Reports List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredReports.map((report) => (
          <Card key={report.id} hover className="flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant="accent">{report.type}</Badge>
                  <Badge variant="success" dot>
                    {report.status}
                  </Badge>
                </div>
                <span className="text-[11px] text-text-muted inline-flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {report.dateRange}
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-accent-primary/10 text-accent-primary flex items-center justify-center shrink-0">
                  <FileBarChart className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-text-primary">{report.title}</h3>
                  <p className="text-xs text-text-secondary mt-1 leading-relaxed">
                    {report.aiSummary}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 p-3 rounded-lg bg-bg-secondary border border-border-subtle text-xs">
                <div>
                  <div className="text-[11px] text-text-muted">Views</div>
                  <div className="font-semibold text-text-primary tabular-nums mt-0.5">
                    {formatNumber(report.highlights.views)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-text-muted">Subscribers</div>
                  <div className="font-semibold text-status-success tabular-nums mt-0.5">
                    {report.highlights.subscriberNet}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-text-muted">Engagement</div>
                  <div className="font-semibold text-accent-primary tabular-nums mt-0.5">
                    {report.highlights.engagementRate}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-border-subtle flex items-center justify-between gap-2 flex-wrap">
              <span className="text-[11px] text-text-muted">
                Generated {formatDate(report.generatedAt)}
              </span>
              <div className="flex items-center gap-2">
                <Button
                  size="xs"
                  variant="secondary"
                  icon={Eye}
                  onClick={() => setPreviewReport(report)}
                >
                  View
                </Button>
                <Button
                  size="xs"
                  variant="secondary"
                  icon={Download}
                  onClick={() => handleDownloadPdf(report)}
                >
                  PDF
                </Button>
                <Button
                  size="xs"
                  variant="ghost"
                  icon={Share2}
                  onClick={() => handleShare(report)}
                >
                  Share
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Report Preview Modal */}
      <Modal
        open={Boolean(previewReport)}
        onClose={() => setPreviewReport(null)}
        title={previewReport?.title}
        subtitle={`${previewReport?.type} Report • ${previewReport?.dateRange}`}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setPreviewReport(null)}>
              Close
            </Button>
            <Button icon={Download} onClick={() => handleDownloadPdf(previewReport)}>
              Download Report
            </Button>
          </>
        }
      >
        {previewReport && (
          <div className="space-y-5 text-xs">
            <div className="p-4 rounded-xl bg-bg-secondary border border-border-subtle space-y-2">
              <div className="flex items-center gap-1.5 font-semibold text-accent-primary">
                <Sparkles className="w-3.5 h-3.5" />
                AI Executive Summary
              </div>
              <p className="text-text-primary leading-relaxed">{previewReport.aiSummary}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-lg bg-bg-secondary border border-border-subtle">
                <div className="text-text-muted">Views</div>
                <div className="text-base font-semibold text-text-primary mt-0.5">
                  {formatNumber(previewReport.highlights.views)}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-bg-secondary border border-border-subtle">
                <div className="text-text-muted">Net Subs</div>
                <div className="text-base font-semibold text-status-success mt-0.5">
                  {previewReport.highlights.subscriberNet}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-bg-secondary border border-border-subtle">
                <div className="text-text-muted">Engagement</div>
                <div className="text-base font-semibold text-accent-primary mt-0.5">
                  {previewReport.highlights.engagementRate}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-bg-secondary border border-border-subtle">
                <div className="text-text-muted">Status</div>
                <div className="text-base font-semibold text-text-primary mt-0.5">
                  {previewReport.status}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="font-semibold text-text-primary">Included Report Sections</div>
              <ul className="space-y-1.5 text-text-secondary">
                {previewReport.sections?.map((s) => (
                  <li key={s} className="p-2.5 rounded-lg bg-bg-secondary border border-border-subtle">
                    • {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>

      {/* Generate Report Modal */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Generate Intelligence Report"
        size="sm"
      >
        <form onSubmit={handleGenerateReport} className="space-y-4">
          <Input
            label="Report title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-text-secondary">Report Type</label>
            <select
              value={newType}
              onChange={(e) => setNewType(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-bg-secondary border border-border-subtle text-sm text-text-primary"
            >
              <option>Weekly</option>
              <option>Monthly</option>
              <option>Audience</option>
              <option>Video Performance</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-text-secondary">Date Range</label>
            <select
              value={newDateRange}
              onChange={(e) => setNewDateRange(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-bg-secondary border border-border-subtle text-sm text-text-primary"
            >
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
              <option>Last 1 Year</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" loading={generating}>
              Generate Report
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
