export default function CheckoutFooter() {
  return (
    <div className="border-t border-gray-200 bg-[#F5F3EE] px-4 sm:px-8 lg:px-12 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-sm text-gray-400">
        <span>🟣</span>
        <span>© 2024 TapMo</span>
      </div>

      <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
        {["Privacy Policy", "Terms", "Refund Policy"].map((link) => (
          <a
            key={link}
            href="#"
            className="text-xs text-gray-400 hover:text-gray-700 font-medium tracking-wide uppercase transition"
          >
            {link}
          </a>
        ))}
      </div>
    </div>
  );
}