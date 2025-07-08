export default function Loading({ visible = false }) {
  if (!visible) return null;
  
  return (
    <div className="fixed top-0 left-0 inset-0 bg-gray-100 backdrop-blur-xs flex items-center justify-center z-50 bg-opacity-40">
      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-themeBlack"></div>
    </div>
  );
}