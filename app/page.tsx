import { signIn, auth, signOut } from "@/auth";

export default async function Home() {
  const session = await auth();

  console.log(session);

  return (
    <>
      {session !== null ? (
        <div>
          <p>Login user: {session.user?.name}</p>
          <img src={session.user?.image as string} alt="user image" />
          <form
            action={async  () =>{
              "use server"
              await signOut()
            }}
            className="my-2"
          >
            <button
              type="submit"
              className="text-gray-900 hover:text-white border border-gray-800 hover:bg-gray-900 focus:ring-4 focus:outline-none focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 dark:border-gray-600 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-gray-800"
            >
              signout
            </button>
          </form>
        </div>
      ) : (
        <div>
          <p>Login</p>
          <form
            action={async () => {
              "use server"
              await signIn("google")
            }}>
            <button
              type="submit"
            >
              Signin with Google
            </button>
          </form>
        </div>
      )}
    </>
  );
}
