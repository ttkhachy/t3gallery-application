import Link from "next/link";

const mockUrls = [
  "https://x4a18kzwsi.ufs.sh/f/nnAXxMYGkWdmSBBNta5s1tnmBh3Fex0Y74UdLr5w8bkCHAXG",
  "https://x4a18kzwsi.ufs.sh/f/nnAXxMYGkWdmRSBRSzLbVo9iqz4UQCXYa3n0IZbTsScJuAhx",
  "https://x4a18kzwsi.ufs.sh/f/nnAXxMYGkWdmligoGOaqjWN8rtL7IYsHaJmG6fCpdOQvkU24",
  "https://x4a18kzwsi.ufs.sh/f/nnAXxMYGkWdmAgnYMmC2g8TtFbyVmNeAWHSnO1QYDU9RBZwq"
];

const mockImages = mockUrls.map((url, index) => ({
  id: index +1,
  url,
}));


export default function HomePage() {
  return (
    <main className="">
      <div className="flex flex-wrap gap-4">{
        mockImages.map((image) => (
          <div key={image.id} className="w-40 object-contain rounded">
            <img src={image.url} />
          </div>
        ))}
      </div>
    </main>
  );
}
