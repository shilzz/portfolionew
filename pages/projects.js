export default function ProjectsPage() { return null; }

export async function getServerSideProps() {
  return {
    redirect: {
      destination: '/#projects',
      permanent: false,
    },
  };
}
