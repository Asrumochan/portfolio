import type { Project, ProjectArtKey } from "../constants/portfolioData";
import { cn } from "../utils/cn";

/*
 * Hand-drawn, themed illustrations for each project (viewBox 320 × 200).
 * Colours come from CSS classes (.art-*) in projects.css, which use the
 * theme variables — so they follow src/constants/colors.ts automatically.
 */
function Art({ art }: { art: ProjectArtKey | "generic" }) {
  switch (art) {
    case "tictactoe":
      return (
        <>
          <path className="art-dim" d="M144 52V148M176 52V148M112 84H208M112 116H208" />
          <path
            className="art-line"
            d="M119 59L137 77M137 59L119 77M151 91L169 109M169 91L151 109M183 123L201 141M201 123L183 141"
          />
          <circle className="art-line-2" cx="192" cy="68" r="10" />
          <circle className="art-line-2" cx="192" cy="100" r="10" />
          <circle className="art-line-2" cx="128" cy="132" r="10" />
          <path className="art-win" d="M114 54L206 146" />
          <text className="art-text" x="34" y="104">
            X · 03
          </text>
          <text className="art-text" x="244" y="104">
            O · 01
          </text>
        </>
      );

    case "rps":
      return (
        <>
          <circle className="art-fill-2" cx="80" cy="92" r="32" />
          <circle className="art-fill" cx="160" cy="92" r="32" />
          <circle className="art-fill-2" cx="240" cy="92" r="32" />
          {/* rock */}
          <path className="art-line" d="M66 100L69 86L80 79L93 84L96 97L88 106L73 107Z" />
          {/* paper */}
          <rect className="art-line" x="148" y="76" width="24" height="32" rx="2" />
          <path className="art-dim" d="M153 85H167M153 92H167M153 99H163" />
          {/* scissors */}
          <circle className="art-line" cx="232" cy="103" r="5" />
          <circle className="art-line" cx="248" cy="103" r="5" />
          <path className="art-line" d="M235 99L251 76M245 99L229 76" />
          {/* who beats whom */}
          <path className="art-dim" d="M116 92H126M122 88L126 92L122 96M196 92H206M202 88L206 92L202 96" />
          <text className="art-text" x="80" y="146" textAnchor="middle">
            ROCK
          </text>
          <text className="art-text" x="160" y="146" textAnchor="middle">
            PAPER
          </text>
          <text className="art-text" x="240" y="146" textAnchor="middle">
            SCISSORS
          </text>
        </>
      );

    case "gamehub":
      return (
        <>
          <path className="art-dash" d="M92 59L124 80M228 59L196 80M92 141L118 126M228 141L202 126" />
          {/* mini game tiles */}
          <rect className="art-fill-2" x="34" y="38" width="58" height="42" rx="6" />
          <path className="art-line" d="M51 51L61 61M61 51L51 61" />
          <circle className="art-line-2" cx="75" cy="56" r="5" />
          <rect className="art-fill-2" x="228" y="38" width="58" height="42" rx="6" />
          <path className="art-solid" d="M250 49L268 59L250 69Z" />
          <rect className="art-fill-2" x="34" y="120" width="58" height="42" rx="6" />
          <path className="art-solid-2" d="M63 131L66 138L73 141L66 144L63 151L60 144L53 141L60 138Z" />
          <rect className="art-fill-2" x="228" y="120" width="58" height="42" rx="6" />
          <circle className="art-solid" cx="246" cy="141" r="4" />
          <circle className="art-solid-2" cx="257" cy="141" r="4" />
          <circle className="art-solid" cx="268" cy="141" r="4" />
          {/* controller */}
          <path
            className="art-fill"
            d="M122 86C122 74 132 68 144 68H176C188 68 198 74 198 86L206 120C209 136 194 142 184 132L174 122H146L136 132C126 142 111 136 114 120Z"
          />
          <path className="art-line" d="M134 95H150M142 87V103" />
          <circle className="art-solid" cx="180" cy="89" r="4" />
          <circle className="art-solid-2" cx="190" cy="97" r="4" />
          <circle className="art-solid" cx="180" cy="105" r="4" />
          <circle className="art-solid-2" cx="170" cy="97" r="4" />
        </>
      );

    case "gym":
      return (
        <>
          <path className="art-line art-thick" d="M84 96H236" />
          <rect className="art-fill" x="88" y="66" width="14" height="60" rx="3" />
          <rect className="art-fill-2" x="104" y="74" width="10" height="44" rx="3" />
          <rect className="art-fill" x="218" y="66" width="14" height="60" rx="3" />
          <rect className="art-fill-2" x="206" y="74" width="10" height="44" rx="3" />
          <rect className="art-solid" x="116" y="88" width="6" height="16" rx="1" />
          <rect className="art-solid" x="198" y="88" width="6" height="16" rx="1" />
          <path className="art-dim" d="M146 90V102M152 90V102M158 90V102M164 90V102M170 90V102" />
          {/* heartbeat */}
          <path className="art-line-2" d="M30 160H118L128 144L140 176L150 150L160 166L168 160H290" />
          <text className="art-text" x="236" y="150">
            BPM 128
          </text>
        </>
      );

    case "ecommerce":
      return (
        <>
          {/* cart */}
          <path className="art-line" d="M58 66H74L88 128H156L168 86H80" />
          <circle className="art-line" cx="98" cy="142" r="6" />
          <circle className="art-line" cx="148" cy="142" r="6" />
          <rect className="art-fill" x="104" y="96" width="18" height="18" rx="3" />
          <rect className="art-fill-2" x="126" y="100" width="16" height="14" rx="3" />
          <circle className="art-solid-2" cx="166" cy="70" r="10" />
          <text className="art-text-dark" x="166" y="74" textAnchor="middle">
            3
          </text>
          {/* product cards */}
          <path className="art-dash" d="M196 70C176 54 150 58 134 88" />
          <rect className="art-fill-2" x="196" y="40" width="92" height="60" rx="8" />
          <rect className="art-fill" x="204" y="48" width="28" height="28" rx="4" />
          <path className="art-dim" d="M240 54H278M240 64H268" />
          <rect className="art-solid" x="240" y="76" width="34" height="14" rx="7" />
          <rect className="art-fill-2" x="196" y="112" width="92" height="60" rx="8" />
          <rect className="art-fill" x="204" y="120" width="28" height="28" rx="4" />
          <path className="art-dim" d="M240 126H278M240 136H268" />
          <rect className="art-solid" x="240" y="148" width="34" height="14" rx="7" />
        </>
      );

    case "aichat":
      return (
        <>
          <path className="art-solid" d="M40 44L43 53L52 56L43 59L40 68L37 59L28 56L37 53Z" />
          {/* assistant reply */}
          <rect className="art-fill-2" x="60" y="40" width="150" height="40" rx="14" />
          <path className="art-dim" d="M74 56H178M74 66H150" />
          {/* user message */}
          <rect className="art-fill" x="112" y="96" width="170" height="36" rx="14" />
          <path className="art-dim" d="M126 110H262M126 120H220" />
          <circle className="art-line" cx="298" cy="114" r="10" />
          {/* typing indicator */}
          <rect className="art-fill-2" x="60" y="148" width="70" height="30" rx="15" />
          <circle className="art-solid art-blink" cx="80" cy="163" r="4" />
          <circle className="art-solid art-blink is-d2" cx="95" cy="163" r="4" />
          <circle className="art-solid art-blink is-d3" cx="110" cy="163" r="4" />
        </>
      );

    default:
      return <path className="art-line" d="M130 70L100 100L130 130M190 70L220 100L190 130M172 60L148 140" />;
  }
}

type ProjectVisualProps = {
  project: Pick<Project, "title" | "image" | "art">;
  className?: string;
};

/**
 * Project picture: the built-in illustration when `art` is set, otherwise the
 * `image` screenshot URL, otherwise a generic code illustration.
 */
function ProjectVisual({ project, className }: ProjectVisualProps) {
  if (!project.art && project.image) {
    return (
      <img
        className={cn("project-shot", className)}
        src={project.image}
        alt={`${project.title} preview`}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <div className={cn("project-art", className)} role="img" aria-label={`${project.title} illustration`}>
      <svg viewBox="0 0 320 200" aria-hidden="true" focusable="false">
        <Art art={project.art ?? "generic"} />
      </svg>
    </div>
  );
}

export default ProjectVisual;
