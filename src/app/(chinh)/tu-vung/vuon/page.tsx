import Link from "@/components/di.tsx";
import { WORD_GROUPS } from "@content/tu-vung/khuon.ts";
import { Art, Empty, PageHead } from "@/components/tranh.tsx";
import { GROUP_NAME } from "@/lib/labels.ts";
import { requireLearner } from "@/lib/page.ts";
import { getSets, type SetView } from "@/lib/vocab.ts";
import { plantOf } from "@/lib/vuon.ts";

export const metadata = { title: "Vườn từ vựng" };

const STAGES = [["cay-0", "Chưa học từ nào"], ["cay-1", "Đã học vài từ"], ["cay-2", "Đã học nửa bộ"], ["cay-3", "Đã học cả bộ"], ["cay-4", "Đã thuộc nửa bộ"], ["cay-5", "Đã thuộc cả bộ"]] as const;

function Pot({ set }: { set: SetView }) {
  const total = set.words.length, plant = plantOf({ ...set, total });
  return (
    <li>
      <Link href={`/tu-vung/${set.id}`} className="chau">
        <span className="ngan"><Art name={plant.art} className="nhac moc-len" /></span>
        <span className="block px-2 pt-3 text-center">
          <span className="block font-to text-lg font-bold leading-tight">{set.name}</span>
          <span className="block text-sm text-chu-phu">{plant.name}. Học {set.saved}/{total}, thuộc {set.learned}</span>
        </span>
      </Link>
    </li>
  );
}

export default async function Garden() {
  const { user } = await requireLearner();
  const sets = await getSets(user.id);
  const growing = sets.filter((s) => s.saved > 0).sort((a, b) => b.learned / b.words.length - a.learned / a.words.length || b.saved / b.words.length - a.saved / a.words.length);
  const waiting = sets.filter((s) => !s.saved);
  const fruit = growing.filter((s) => s.learned === s.words.length).length;

  return (
    <div className="khung">
      <PageHead title="Vườn từ vựng" art="c-cay" wall="xanh" back={{ href: "/tu-vung", name: "Từ vựng" }}>
        {growing.length
          ? <>Vườn của bạn có {growing.length} cây{fruit > 0 && `, ${fruit} cây đã ra quả`}. Học thêm từ thì cây lớn thêm; nghỉ bao lâu cây cũng không héo.</>
          : <>Mỗi bộ từ là một chậu cây. Học thêm từ thì cây lớn thêm; nghỉ bao lâu cây cũng không héo.</>}
      </PageHead>

      {growing.length ? (
        <section aria-labelledby="dang-lon" className="mt-10">
          <h2 id="dang-lon" className="text-2xl">Đang lớn</h2>
          <ul className="gian-cay mt-2">{growing.map((s) => <Pot key={s.id} set={s} />)}</ul>
        </section>
      ) : (
        <div className="mt-10"><Empty art="c-the" title="Vườn đang chờ hạt đầu tiên" action={<Link href="/tu-vung" className="nut nut-chinh">Chọn một bộ từ</Link>}>Học vài từ ở bộ nào thì chậu của bộ đó nảy mầm.</Empty></div>
      )}

      <section aria-labelledby="cach-lon" className="giay to-giay mt-12">
        <h2 id="cach-lon" className="text-2xl">Cây lớn thế nào</h2>
        <ol className="mt-3 grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-6">{STAGES.map(([art, name]) => <li key={art} className="text-center"><Art name={art} className="mx-auto h-24 w-auto" /><p className="mt-1.5 text-sm font-semibold leading-snug">{name}</p></li>)}</ol>
      </section>

      {waiting.length > 0 && (
        <section aria-labelledby="gieo-them" className="mt-12">
          <h2 id="gieo-them" className="text-2xl">Gieo thêm</h2>
          <p className="text-chu-phu">{waiting.length} chậu còn trống. Chọn chủ đề bạn cần dùng trước.</p>
          <div className="mt-4 space-y-5">
            {WORD_GROUPS.filter((g) => waiting.some((s) => s.group === g)).map((g) => (
              <div key={g}>
                <h3 className="text-lg">{GROUP_NAME[g]}</h3>
                <ul className="mt-2 flex flex-wrap gap-2.5">{waiting.filter((s) => s.group === g).map((s) => <li key={s.id}><Link prefetch={false} href={`/tu-vung/${s.id}`} className="chip">{s.name} <span className="font-normal text-chu-phu">{s.words.length} từ</span></Link></li>)}</ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
