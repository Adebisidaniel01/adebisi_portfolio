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
      </div>
    </footer>
  );
}
