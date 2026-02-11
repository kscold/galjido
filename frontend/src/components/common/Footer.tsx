import { MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500">
              <MapPin className="h-4 w-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-bold text-gray-900">갈지도</span>
          </div>
          <p className="text-sm text-gray-400">
            사진만 올리면 나만의 맛집 지도가 완성됩니다
          </p>
          <p className="text-xs text-gray-300">
            &copy; 2025 갈지도. OpenAI API Hackathon Project.
          </p>
        </div>
      </div>
    </footer>
  );
}
