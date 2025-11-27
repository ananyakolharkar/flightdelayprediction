import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileSpreadsheet, X, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface DatasetUploadProps {
  onUploadComplete: () => void;
}

export function DatasetUpload({ onUploadComplete }: DatasetUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/json': ['.json'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx']
    },
    maxFiles: 1
  });

  const handleUpload = () => {
    if (!file) return;
    
    setUploading(true);
    // Simulate upload progress
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 15;
      if (currentProgress > 100) {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(() => {
          setUploading(false);
          onUploadComplete();
        }, 500);
      }
      setProgress(currentProgress);
    }, 200);
  };

  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFile(null);
    setProgress(0);
  };

  return (
    <div className="glass-panel p-6 rounded-xl tech-border h-full flex flex-col">
      <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
        <div className="p-2 bg-primary/10 rounded-lg">
          <FileSpreadsheet className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-display font-semibold text-white">Dataset Ingestion</h2>
          <p className="text-xs text-muted-foreground">Upload historical flight data for batch training</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center">
        {!file ? (
          <div 
            {...getRootProps()} 
            className={cn(
              "border-2 border-dashed border-white/10 rounded-xl p-10 text-center cursor-pointer transition-all duration-300 hover:border-primary/50 hover:bg-primary/5 group h-64 flex flex-col items-center justify-center",
              isDragActive && "border-primary bg-primary/10"
            )}
          >
            <input {...getInputProps()} />
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Upload className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">
              {isDragActive ? "Drop dataset here" : "Drag & Drop Dataset"}
            </h3>
            <p className="text-sm text-muted-foreground max-w-xs mx-auto">
              Supports CSV, JSON, or Parquet files. Max file size 500MB.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-4 relative group">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <FileSpreadsheet className="w-6 h-6 text-blue-400" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-white truncate">{file.name}</h4>
                <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              {!uploading && (
                <button 
                  onClick={removeFile}
                  className="p-2 hover:bg-white/10 rounded-full text-muted-foreground hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {uploading ? (
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-muted-foreground uppercase font-mono">
                  <span>Uploading to Spark Cluster...</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-2 bg-white/10" />
              </div>
            ) : (
              <Button 
                onClick={handleUpload}
                className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest shadow-[0_0_20px_rgba(6,182,212,0.3)]"
              >
                Process Dataset
              </Button>
            )}
          </div>
        )}
      </div>
      
      <div className="mt-6 pt-6 border-t border-white/10 text-center">
         <p className="text-xs text-muted-foreground font-mono">
           SECURE DATA TUNNEL ENCRYPTED (AES-256)
         </p>
      </div>
    </div>
  );
}
