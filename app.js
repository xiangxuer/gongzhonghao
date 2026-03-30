// 公众号AI写作排版系统 - MVP
const $ = (s) => document.querySelector(s);

// 步骤状态管理
const state = {
  topic: '',
  template: 'minimal',
  title: '',
  content: '',
  step: 1
};

// 极简黑白灰模板（inline-css 保证粘贴到公众号后台不丢格式）
const templates = {
  minimal: (title, content) => `
<h1 style="margin:24px 0 16px;font-size:20px;font-weight:600;text-align:center;color:#000;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue','PingFang SC','Microsoft YaHei',sans-serif;">${title}</h1>
<div style="margin:0 0 24px;text-align:center;">
  <span style="display:inline-block;width:40px;height:2px;background:#999;"></span>
</div>
<article style="margin:0 0 32px;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue','PingFang SC','Microsoft YaHei',sans-serif;font-size:16px;color:#333;line-height:1.75;">
  ${content.split('\n').map(p => p.trim()).filter(Boolean).map(p => {
    if (p.startsWith('【')) return `<p style="margin:16px 0;padding:12px 16px;background:#f5f5f5;border-left:4px solid #666;font-weight:500;">${p}</p>`;
    return `<p style="margin:16px 0;text-indent:2em;">${p}</p>`;
  }).join('\n')}
</article>
<p style="margin:32px 0 24px;padding-top:16px;border-top:1px solid #eee;font-size:14px;color:#666;text-align:center;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue','PingFang SC','Microsoft YaHei',sans-serif;">感谢阅读，欢迎留言交流</p>`
};

// 步骤切换
function setStep(n) {
  state.step = n;
  document.querySelectorAll('.step').forEach(el => el.classList.remove('active'));
  $(`#step${n}`).classList.add('active');
  $('#stepper').textContent = `步骤 ${n}/4`;
}

// 生成文章（调用AI接口）
async function generateArticle(topic) {
  if (!topic.trim()) {
    alert('请输入主题');
    return;
  }
  $('#nextStep2').disabled = true;
  $('#nextStep2').textContent = '生成中...';
  
  try {
    // MVP阶段使用模拟数据，后续接入真实AI接口
    await new Promise(r => setTimeout(r, 1500));

    // 全新模拟逻辑：更自然、更“说人话”
    state.title = `搞定“${topic}”，其实就这三步！`;

    const intro = `你是否也曾为“${topic}”感到头疼？想做好，却总是感觉无从下手，或者效果不尽人意。别担心，这几乎是所有人都会遇到的问题。今天，我就用大白话，跟你聊聊如何轻松搞定“${topic}”，看完就能用！`;

    const points = [
        {
            title: '第一步：摆正心态，从“小处”着手',
            content: `很多人一提到 ${topic}，就想一步到位，追求完美。结果呢？压力山大，迟迟不敢开始。其实，我们不妨换个思路，从一个最小的、最容易实现的目标开始。比如，如果你的主题是“学习理财”，那就先从“每天记账”这个小习惯开始。完成小目标带来的成就感，会推着你不断向前。`
        },
        {
            title: '第二步：找到“榜样”，模仿再超越',
            content: `在 ${topic} 这个领域，肯定已经有很多做得很好的人。找到他们，看看他们是怎么做的。别觉得模仿是件丢人的事，最高效的学习就是从模仿开始的。拆解他们的作品、分析他们的思路，然后问自己：“这个方法我能用吗？有没有可以改进的地方？”。模仿，是为了更快地内化，最终形成你自己的风格。`
        },
        {
            title: '第三步：坚持输出，用“分享”倒逼输入',
            content: `学得再多，不拿出来用，永远都只是“知道”而已。尝试着把你学到的关于 ${topic} 的知识分享出去，哪怕只是在朋友圈发一段心得。为了能把事情给别人讲清楚，你会被迫去思考、去查证，这个过程会极大地加深你的理解。分享，是最好的学习方式，没有之一。`
        }
    ];

    const body = points.map(point => {
        return `【${point.title}】\n${point.content}`;
    }).join('\n\n');

    const summary = `总结一下，搞定 ${topic} 没那么玄乎，关键就三步：从小处着手，建立信心；找到榜样，高效学习；坚持分享，倒逼成长。现在，就从第一步开始，行动起来吧！你会发现，${topic} 真的没那么难。`;

    state.content = `${intro}\n\n${body}\n\n${summary}`;
    
    $('#previewTitle').textContent = state.title;
    $('#previewContent').innerHTML = templates[state.template](state.title, state.content);
    
    setStep(3);
  } catch (error) {
    alert('生成失败，请重试');
    console.error(error);
  } finally {
    $('#nextStep2').disabled = false;
    $('#nextStep2').textContent = '生成文章';
  }
}

// 复制HTML
function copyHTML() {
  const html = templates[state.template](state.title, state.content);
  navigator.clipboard.writeText(html).then(() => {
    alert('HTML已复制到剪贴板，可直接粘贴到公众号后台');
  }).catch(err => {
    console.error(err);
    alert('复制失败，请手动复制');
  });
}

// 重新开始
function reset() {
  state.topic = '';
  state.title = '';
  state.content = '';
  $('#topicInput').value = '';
  setStep(1);
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
  // 绑定事件
  $('#nextStep1').addEventListener('click', () => {
    state.topic = $('#topicInput').value.trim();
    if (!state.topic) {
      alert('请输入主题');
      return;
    }
    setStep(2);
  });
  
  $('#nextStep2').addEventListener('click', () => {
    generateArticle(state.topic);
  });
  
  $('#copyBtn').addEventListener('click', copyHTML);
  $('#resetBtn').addEventListener('click', reset);
  
  // 回车快捷键
  $('#topicInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      $('#nextStep1').click();
    }
  });
  
  // 初始状态
  setStep(1);
});