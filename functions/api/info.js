export async function onRequest(context) {
  // এই ডাটা ইউজার সরাসরি সোর্স কোডে পাবে না
  const secretData = {
    notice: "আগামীকাল সকাল ১০টায় ল্যাব এক্সাম হবে।",
    teacherPhone: "017XXXXXXXX"
  };

  return new Response(JSON.stringify(secretData), {
    headers: {
      "content-type": "application/json;charset=UTF-8",
    },
  });
}