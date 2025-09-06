import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/media';
import { useToast } from '@/hooks/use-toast';
import PageLayout from '@/components/PageLayout';
import PageSEO from '@/seo/PageSEO';
import { copy } from '@/data/copy';

interface FileObject {
  name: string;
  id?: string;
  updated_at?: string;
  created_at?: string;
  last_accessed_at?: string;
  metadata?: any;
}

export default function AdminMedia() {
  const [prefix, setPrefix] = useState('portfolio');
  const [files, setFiles] = useState<FileObject[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({});
  const { toast } = useToast();

  const BUCKET = (import.meta.env.VITE_SUPABASE_BUCKET as string) || 'Public';

  const listPrefix = async (prefixPath: string) => {
    if (!supabase) {
      toast({ title: 'خطأ', description: 'Supabase غير مكوّن', variant: 'destructive' });
      return;
    }

    try {
      const cleanPrefix = prefixPath.replace(/^\/+|\/+$/g, '');
      const { data, error } = await supabase
        .storage
        .from(BUCKET)
        .list(cleanPrefix, { limit: 100, sortBy: { column: 'name', order: 'asc' } });

      if (error) throw error;
      setFiles(data || []);
    } catch (error) {
      console.error('Error listing files:', error);
      toast({ title: 'خطأ', description: 'فشل في قراءة الملفات', variant: 'destructive' });
    }
  };

  const uploadFiles = async (fileList: FileList) => {
    if (!supabase || !fileList.length) return;

    setUploading(true);
    const cleanPrefix = prefix.replace(/^\/+|\/+$/g, '');

    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      
      try {
        // Sanitize and compress image
        const sanitizedFile = await sanitizeImage(file);
        const timestamp = Date.now();
        const fileName = `shaheen-${cleanPrefix.replace('/', '-')}-${timestamp}.jpg`;
        const filePath = `${cleanPrefix}/${fileName}`;

        setUploadProgress(prev => ({ ...prev, [fileName]: 0 }));

        const { error } = await supabase.storage
          .from(BUCKET)
          .upload(filePath, sanitizedFile, {
            cacheControl: '3600',
            upsert: false
          });

        if (error) throw error;

        setUploadProgress(prev => ({ ...prev, [fileName]: 100 }));
        toast({ title: 'تم', description: `تم رفع ${file.name} (مُحسَّن)` });

      } catch (error) {
        console.error('Upload error:', error);
        toast({ title: 'خطأ', description: `فشل رفع ${file.name}`, variant: 'destructive' });
      }
    }

    setUploading(false);
    setUploadProgress({});
    await listPrefix(prefix);
  };

  // Sanitize image: compress, remove EXIF, crop edges if needed
  const sanitizeImage = (file: File): Promise<File> => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d')!;
      const img = new Image();
      
      img.onload = () => {
        // Crop 2% from edges to remove potential watermarks
        const cropPercent = 0.02;
        const cropX = img.width * cropPercent;
        const cropY = img.height * cropPercent;
        const cropWidth = img.width * (1 - cropPercent * 2);
        const cropHeight = img.height * (1 - cropPercent * 2);
        
        canvas.width = cropWidth;
        canvas.height = cropHeight;
        
        // Draw cropped image
        ctx.drawImage(img, cropX, cropY, cropWidth, cropHeight, 0, 0, cropWidth, cropHeight);
        
        // Convert to blob with compression
        canvas.toBlob((blob) => {
          if (blob) {
            const sanitizedFile = new File([blob], file.name, { type: 'image/jpeg' });
            resolve(sanitizedFile);
          }
        }, 'image/jpeg', 0.85);
      };
      
      img.src = URL.createObjectURL(file);
    });
  };

  const deleteFile = async (fileName: string) => {
    if (!supabase) return;

    try {
      const cleanPrefix = prefix.replace(/^\/+|\/+$/g, '');
      const filePath = `${cleanPrefix}/${fileName}`;

      const { error } = await supabase.storage
        .from(BUCKET)
        .remove([filePath]);

      if (error) throw error;

      toast({ title: 'تم', description: `تم حذف ${fileName}` });
      await listPrefix(prefix);
    } catch (error) {
      console.error('Delete error:', error);
      toast({ title: 'خطأ', description: `فشل حذف ${fileName}`, variant: 'destructive' });
    }
  };

  const getPublicUrl = (fileName: string) => {
    if (!supabase) return '';
    const cleanPrefix = prefix.replace(/^\/+|\/+$/g, '');
    const filePath = `${cleanPrefix}/${fileName}`;
    const { data } = supabase.storage.from(BUCKET).getPublicUrl(filePath);
    return data.publicUrl;
  };

  useEffect(() => {
    listPrefix(prefix);
  }, [prefix]);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files) {
      uploadFiles(e.dataTransfer.files);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <PageLayout>
      <PageSEO
        path="/admin/media"
        title="إدارة الميديا | أعمال الشاهين"
        description="لوحة إدارة ملفات Supabase"
        lang="ar"
      />
      
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Warning Banner */}
        <div className="mb-6 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-xl text-center">
          <p className="text-yellow-300 text-sm">⚠ أداة تطوير: يُنصح بإضافة مصادقة قبل الاستخدام العام</p>
        </div>

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white mb-2">إدارة الميديا</h1>
          <p className="text-slate-400">البكت: <span className="text-cyan-400">{BUCKET}</span></p>
        </div>

        {/* Prefix Input with Presets */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-300 mb-2">
            المجلد (Prefix)
          </label>
          <input
            type="text"
            value={prefix}
            onChange={(e) => setPrefix(e.target.value)}
            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 mb-3"
            placeholder="مثال: solutions/interactive-screens"
          />
          
          {/* Quick Presets */}
          <div className="flex flex-wrap gap-2">
            {['portfolio', ...copy.solutions.map(s => s.key)].map(preset => (
              <button
                key={preset}
                onClick={() => setPrefix(preset)}
                className={`px-3 py-1 text-xs rounded transition ${
                  prefix === preset 
                    ? 'bg-cyan-600 text-white' 
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
          
          <p className="text-xs text-slate-500 mt-2">
            الصور ستُحسَّن تلقائياً: قص 2% من الحواف، ضغط 85%، إزالة EXIF
          </p>
        </div>

        {/* Upload Area */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-slate-300 mb-2">
            رفع الملفات
          </label>
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            className="border-2 border-dashed border-slate-600 rounded-xl p-8 text-center hover:border-cyan-500 transition-colors"
          >
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => e.target.files && uploadFiles(e.target.files)}
              className="hidden"
              id="file-upload"
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              <div className="text-slate-400">
                <p className="text-lg mb-2">اسحب الملفات هنا أو اضغط للاختيار</p>
                <p className="text-sm">JPG, PNG, WebP مدعومة</p>
              </div>
            </label>
          </div>

          {/* Upload Progress */}
          {Object.keys(uploadProgress).length > 0 && (
            <div className="mt-4 space-y-2">
              {Object.entries(uploadProgress).map(([fileName, progress]) => (
                <div key={fileName} className="bg-slate-800 rounded p-3">
                  <p className="text-sm text-slate-300 mb-1">{fileName}</p>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-cyan-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Files Grid */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-white">
              الملفات الموجودة ({files.length})
            </h2>
            <button
              onClick={() => listPrefix(prefix)}
              className="px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded text-sm text-white transition"
            >
              تحديث
            </button>
          </div>

          {files.length === 0 ? (
            <p className="text-slate-400 text-center py-8">لا توجد ملفات في هذا المجلد</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {files.map((file) => (
                <div key={file.name} className="relative group">
                  <div className="aspect-square overflow-hidden rounded-lg bg-slate-800">
                    <img
                      src={getPublicUrl(file.name)}
                      alt={file.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                    <button
                      onClick={() => deleteFile(file.name)}
                      className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded text-white text-sm transition"
                    >
                      حذف
                    </button>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 truncate">{file.name}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Usage Instructions */}
        <div className="mt-8 p-4 bg-slate-800/50 rounded-lg">
          <h3 className="text-sm font-medium text-slate-300 mb-2">طريقة الاستخدام:</h3>
          <ol className="text-xs text-slate-400 space-y-1 list-decimal list-inside">
            <li>أدخل اسم المجلد أو اختر من الأزرار السريعة</li>
            <li>اسحب الصور أو اضغط لاختيارها</li>
            <li>ستُحسَّن الصور تلقائياً (قص حواف، ضغط، إزالة بيانات EXIF)</li>
            <li>انتظر حتى اكتمال الرفع</li>
            <li>افتح /solutions أو /portfolio لرؤية الصور مباشرة</li>
          </ol>
          
          <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded">
            <p className="text-yellow-300 text-xs">
              <strong>تنبيه:</strong> الصور ستُقص من الحواف 2% تلقائياً لإزالة أي شعارات أو علامات مائية محتملة.
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}