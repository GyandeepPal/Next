export const instant = false;

export default async function Page({ params }) {
  const { slug } = await params;

  let languages = ["python", "java", "c++", "c#", "javascript"];

  if (languages.includes(slug)) {
    return (
      <div>
        My Post: {slug}
      </div>
    );
  } else {
    return (
      <div>
        My Post is not Found
      </div>
    );
  }
}