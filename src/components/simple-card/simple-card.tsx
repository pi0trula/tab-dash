export default function SimpleCard() {
  return (
    <div className="p-2 w-25 h-25 rounded-xl flex flex-col justify-center items-center gap-2 bg-neutral-800">
      <div className="w-12 h-12 flex items-center justify-center">
        <img src="https://cdn.jsdelivr.net/gh/selfhst/icons/svg/home-assistant.svg" />
      </div>
      <div className="text-center text-xs">Home Assistant</div>
    </div>
  );
}
