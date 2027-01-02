import { site } from "@/data/site";

export function Footer() {
  return (
    <footer id="credits">
      <div className="ending-credits">
        <div>Built by {site.name}. </div>
        <div>
          Design inspired by{" "}
          <a href="https://gazijarin.com" target="_blank" rel="noopener noreferrer">
            Gazi Jarin
          </a>
          . All rights reserved. ©
        </div>
        <a href="#intro" className="inline-block mt-3 font-mono text-[13px] text-green-bright">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
