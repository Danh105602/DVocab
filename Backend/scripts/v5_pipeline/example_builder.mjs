import { capitalize } from "./dict_parsers.mjs";

function firstShortGloss(meaningVi) {
  const first = (meaningVi || "").split(/[;,]/)[0].trim();
  return first || meaningVi || "";
}

export function buildWordMatchedExample(lang, item) {
  const w = (item.word || "").trim();
  const pos = (item.partOfSpeech || "").toLowerCase();
  const gloss = firstShortGloss(item.meaningVi);
  const glossLow = gloss ? gloss.charAt(0).toLowerCase() + gloss.slice(1) : "";

  if (lang === "en") {
    if (pos.includes("phrasal")) {
      return {
        sentence: `We need to ${w} before the deadline arrives.`,
        reading: "",
        translationVi: `Chúng ta cần ${glossLow} trước khi đến hạn chót.`,
      };
    }
    if (pos.includes("verb")) {
      return {
        sentence: `They plan to ${w} carefully in this project.`,
        reading: "",
        translationVi: `Họ dự định sẽ ${glossLow} một cách cẩn thận trong dự án này.`,
      };
    }
    if (pos.includes("adj")) {
      return {
        sentence: `This approach seems remarkably ${w} in practice.`,
        reading: "",
        translationVi: `Cách tiếp cận này có vẻ rất ${glossLow} trong thực tế.`,
      };
    }
    if (pos.includes("adv")) {
      return {
        sentence: `She handled the situation ${w} from the start.`,
        reading: "",
        translationVi: `Cô ấy đã xử lý tình huống một cách ${glossLow} ngay từ đầu.`,
      };
    }
    return {
      sentence: `Understanding the ${w} helps clarify the whole topic.`,
      reading: "",
      translationVi: `Hiểu rõ về ${glossLow} giúp làm sáng tỏ toàn bộ chủ đề.`,
    };
  }

  if (lang === "zh") {
    const py = item.phonetic || "";
    if (pos.includes("成语")) {
      return {
        sentence: `老师常常用“${w}”来鼓励大家。`,
        reading: `Lǎoshī chángcháng yòng "${py}" lái gǔlì dàjiā.`,
        translationVi: `Thầy cô thường dùng câu "${glossLow}" để khích lệ mọi người.`,
      };
    }
    if (pos.includes("动词")) {
      return {
        sentence: `我们在工作和生活中经常${w}。`,
        reading: `Wǒmen zài gōngzuò hé shēnghuó zhōng jīngcháng ${py}.`,
        translationVi: `Chúng tôi thường xuyên ${glossLow} trong công việc và đời sống.`,
      };
    }
    if (pos.includes("形容词")) {
      return {
        sentence: `大家觉得这个方案非常${w}。`,
        reading: `Dàjiā juéde zhège fāng'àn fēicháng ${py}.`,
        translationVi: `Mọi người cảm thấy phương án này vô cùng ${glossLow}.`,
      };
    }
    return {
      sentence: `今天我们重点学习关于${w}的表达。`,
      reading: `Jīntiān wǒmen zhòngdiǎn xuéxí guānyú ${py} de biǎodá.`,
      translationVi: `Hôm nay chúng ta tập trung học cách diễn đạt liên quan đến ${glossLow}.`,
    };
  }

  if (lang === "ko") {
    const rom = item.phonetic || "";
    if (pos.includes("동사") || pos.includes("형용사") || w.endsWith("다")) {
      const stem = w.endsWith("다") ? w.slice(0, -1) : w;
      if (pos.includes("형용사")) {
        return {
          sentence: `이 상황은 생각보다 정말 ${stem}다고 느껴져요.`,
          reading: rom ? `I sanghwangeun saenggakboda jeongmal (${rom}) neukkyeojyeoyo.` : "",
          translationVi: `Tình huống này mang lại cảm giác thật sự ${glossLow} hơn dự kiến.`,
        };
      }
      return {
        sentence: `우리는 목표를 위해 꾸준히 ${stem}려고 해요.`,
        reading: rom ? `Urineun mokpyoreul wihae kkujunhi (${rom}) haeyo.` : "",
        translationVi: `Chúng tôi luôn cố gắng ${glossLow} đều đặn vì mục tiêu.`,
      };
    }
    return {
      sentence: `이 ${w}은/는 실제 회화와 기사에서 자주 쓰여요.`,
      reading: rom ? `I ${rom} silje hoehwawa gisaeseo jaju sseuyeoyo.` : "",
      translationVi: `Từ "${glossLow}" được dùng rất phổ biến trong hội thoại và báo chí thực tế.`,
    };
  }

  // German
  const bareDe = w.replace(/^(der|die|das)\s+/i, "").trim();
  if (pos.includes("trennbares") || pos.includes("verb")) {
    return {
      sentence: `Wir wollen heute gemeinsam ${bareDe}.`,
      reading: "",
      translationVi: `Hôm nay chúng tôi muốn cùng nhau ${glossLow}.`,
    };
  }
  if (pos.includes("adj") || pos.includes("adv")) {
    return {
      sentence: `Dieser Vorschlag wirkt wirklich sehr ${bareDe}.`,
      reading: "",
      translationVi: `Đề xuất này trông thật sự rất ${glossLow}.`,
    };
  }
  const hasArt = /^(der|die|das)\s+/i.test(w);
  return {
    sentence: hasArt
      ? `${capitalize(w)} spielt im Alltag eine wichtige Rolle.`
      : `${capitalize(bareDe)} ist in diesem Zusammenhang sehr wichtig.`,
    reading: "",
    translationVi: `${gloss} đóng vai trò rất quan trọng trong ngữ cảnh này.`,
  };
}
