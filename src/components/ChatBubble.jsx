import { cn } from "@/lib/utils";
export default function ChatBubble({ className, style, children }) {
  return (
    <div className={cn("absolute", className)} style={style}>
      <div className="relative inline-block m-4">
        {/* Gelembung utama */}
        <div className="bg-accent text-white p-4 pl-6 rounded-r-lg rounded-tl-lg shadow-sm">
          {children}
        </div>

        {/* Ekor gelembung */}
          {/* <div className="absolute left-[-16px] bottom-[-2px]">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 21.3639C8.33333 22.3218 6.33333 22.3218 4.66667 21.3639L0.5 18.9619C-0.166667 18.5779 -0.166667 17.6163 0.5 17.2323L16 8.36391C17.6667 7.40602 19.6667 7.40602 21.3333 8.36391L23.5 9.6019C24.1667 9.9859 24.1667 10.9475 23.5 11.3315L10 21.3639Z"
                className="fill-accent"
              />
            </svg>
          </div> */}
      </div>
    </div>
  );
}