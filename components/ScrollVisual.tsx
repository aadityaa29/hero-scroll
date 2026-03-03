export default function ScrollVisual() {
  return (
    <div className="absolute bottom-10">
      <img
        src="/car.png"
        alt="Scroll Object"
        className="scroll-object w-[400px] transition-transform duration-300"
      />
    </div>
  );
}