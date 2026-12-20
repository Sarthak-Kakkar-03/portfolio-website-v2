import certifications from "../../data/certifications.json";
import { ExternalIcon } from "../ui/icons";

// Seal colour per issuer, so badges from the same issuer read as a set.
const SEAL = {
  AWS: "text-accent",
};

/** Hexagonal seal with the issuer's short name. */
function Seal({ label }) {
  return (
    <span
      className={`relative grid h-16 w-14 shrink-0 place-items-center ${SEAL[label] ?? "text-accent"}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 56 64"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <path
          d="M28 2 53 16.5v31L28 62 3 47.5v-31Z"
          fill="currentColor"
          fillOpacity="0.1"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M28 9 47 20v24L28 55 9 44V20Z"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </svg>
      <span className="relative text-[0.8rem] font-bold tracking-tight">
        {label}
      </span>
    </span>
  );
}

/** The issuer's badge art, or a drawn seal when there is none. */
function Mark({ cert }) {
  if (!cert.image) return <Seal label={cert.issuerShort} />;
  return (
    <img
      src={cert.image}
      alt=""
      width={240}
      height={240}
      loading="lazy"
      decoding="async"
      className="h-20 w-20 shrink-0 object-contain"
    />
  );
}

function Badge({ cert }) {
  const body = (
    <>
      <div className="flex items-start gap-4">
        <Mark cert={cert} />
        <div className="min-w-0 pt-1">
          <h3 className="font-semibold leading-snug">{cert.name}</h3>
          <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
        </div>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1 border-t border-rule pt-4 text-sm">
        <div>
          <dt className="text-muted">Issued</dt>
          <dd className="font-medium tabular-nums">{cert.issued}</dd>
        </div>
        {cert.expires && (
          <div>
            <dt className="text-muted">Expires</dt>
            <dd className="font-medium tabular-nums">{cert.expires}</dd>
          </div>
        )}
        {cert.credentialId && (
          <div className="col-span-2 mt-2">
            <dt className="text-muted">Credential ID</dt>
            <dd className="font-medium tabular-nums">{cert.credentialId}</dd>
          </div>
        )}
      </dl>
      {cert.url && (
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-accent">
          Show credential <ExternalIcon size={14} />
        </span>
      )}
    </>
  );

  const card =
    "flex h-full flex-col rounded-2xl border border-rule bg-raised p-6 transition-colors";

  return (
    <li>
      {cert.url ? (
        <a
          href={cert.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`${card} hover:border-accent`}
        >
          {body}
        </a>
      ) : (
        <div className={card}>{body}</div>
      )}
    </li>
  );
}

export default function Certifications() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {certifications.map((cert) => (
        <Badge key={cert.name} cert={cert} />
      ))}
    </ul>
  );
}
