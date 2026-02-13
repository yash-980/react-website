import { useClerk } from "@clerk/clerk-react";

export default function LogoutButton() {
  const { signOut } = useClerk();

  return (
    <button
      onClick={() => signOut({ redirectUrl: "/" })}
      style={{
        display: "flex",
        alignItems: "center",
        padding: "10px 18px",
        borderRadius: 8,
        border: "none",
        cursor: "pointer",
      }}
    >
      Logout
    </button>
  );
}
