const pageUrl = /^https?:/.test(location.protocol) ? location.href : 'https://e-plus.media/';
const pageTitle = document.title;
const enc = encodeURIComponent;
const shareLinks = {
  vk: 'https://vk.com/share.php?url=' + enc(pageUrl),
  ok: 'https://connect.ok.ru/offer?url=' + enc(pageUrl),
  telegram: 'https://t.me/share/url?url=' + enc(pageUrl) + '&text=' + enc(pageTitle),
  whatsapp: 'https://api.whatsapp.com/send?text=' + enc(pageTitle + ' ' + pageUrl)
};
document.querySelectorAll('[data-share]').forEach(link => {
  const url = shareLinks[link.dataset.share];
  if (url) link.href = url;
});

const quizAnswers = [
  {
    correct: 0,
    right: {
      title: 'Верно!',
      text: `Рэли заделал асфальтом щели в  корпусах своих судов
и  защитил их от  воды — почти так же, как  более чем  за  два тысячелетия
до  него битумом защищали от  влаги сооружения Вавилона.
Мореплаватель высоко оценил находку: местный материал
не  плавился на  солнце, в  отличие от  норвежской смолы. А  почти три
века спустя асфальт из  того же  озера начали отправлять на  улицы
американских городов.`
    },
    wrong: {
      title: `Не  совсем. Правильный ответ —
чтобы законопатить корабли.`,
      text: `Рэли заделал асфальтом щели в  корпусах своих судов,
чтобы защитить их от  воды. С  тех пор природный асфальт Тринидада
стал известен в  Европе — задолго до  того, как  его начали применять
в  дорожном строительстве.`
    }
  },
  {
    correct: 1,
    right: {
      title: 'Точно!',
      text: `Основную часть асфальтобетона составляют минеральные материалы — щебень, песок.

Битумного вяжущего в  смеси значительно меньше, но  именно оно обволакивает
минеральные частицы и  связывает их между  собой. Поэтому свойства вяжущего
заметно влияют на  характеристики готового покрытия.`
    },
    wrong: {
      title: `Правильный ответ — щебень, песок.`,
      text: `Битума в  асфальтобетонной смеси относительно немного. Его задача —
подобно «клею», связать минеральные материалы в  единый монолит.`
    }
  },
  {
    correct: 2,
    right: {
      title: 'Верно!',
      text: `Асфальт — один из  немногих строительных материалов, которые
можно перерабатывать многократно. При  нагреве старый битум
размягчается и  снова работает как  вяжущее,
а  щебень опять становится частью смеси.`
    },
    wrong: {
      title: `Не  совсем. Асфальт можно
перерабатывать многократно.`,
      text: `Битум в  старом покрытии при  нагреве снова становится вяжущим,
а  щебень опять идет в  дело. Поэтому снятый с  дороги асфальт можно
возвращать в  новые смеси несколько раз, и  он не  теряет
своего назначения.`
    }
  }
];

const modal = document.getElementById('answer-modal');
const modalCard = modal.querySelector('.answer-modal__card');
const modalTitle = modal.querySelector('.answer-modal__title');
const modalText = modal.querySelector('.answer-modal__text');
const modalClose = modal.querySelector('.answer-modal__close');
let lastFocus = null;
let onModalClose = null;

const openAnswerModal = (answer, isCorrect, trigger) => {
  lastFocus = trigger;
  const feedback = isCorrect ? answer.right : answer.wrong;
  modalTitle.textContent = feedback.title;
  modalText.textContent = feedback.text;
  modalCard.classList.toggle('is-wrong', !isCorrect);
  modal.hidden = false;
  document.body.classList.add('modal-open');
  modalClose.focus();
};

const closeAnswerModal = () => {
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove('modal-open');
  if (onModalClose) onModalClose();
  onModalClose = null;
  if (lastFocus) lastFocus.focus({ preventScroll: true });
};

modal.querySelectorAll('[data-answer-close]').forEach(el => el.addEventListener('click', closeAnswerModal));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !modal.hidden) closeAnswerModal();
});

document.querySelectorAll('.acc__item--quiz').forEach((item, quizIndex) => {
  const options = Array.from(item.querySelectorAll('.quiz__option'));
  const submit = item.querySelector('.quiz__submit');
  const answer = quizAnswers[quizIndex];
  let checked = false;
  submit.disabled = true;

  if (!answer) return;

  options.forEach(option => {
    option.addEventListener('click', () => {
      if (checked) return;
      options.forEach(o => {
        o.classList.remove('is-selected');
        o.setAttribute('aria-pressed', 'false');
      });
      option.classList.add('is-selected');
      option.setAttribute('aria-pressed', 'true');
      submit.disabled = false;
    });
  });

  submit.addEventListener('click', () => {
    const selected = options.find(o => o.classList.contains('is-selected'));
    if (!selected || checked) return;
    checked = true;
    const isCorrect = options.indexOf(selected) === answer.correct;
    options.forEach(o => {
      o.disabled = true;
    });
    submit.disabled = true;
    onModalClose = () => {
      checked = false;
      options.forEach(o => {
        o.disabled = false;
        o.classList.remove('is-selected');
        o.setAttribute('aria-pressed', 'false');
      });
      submit.disabled = true;
    };
    openAnswerModal(answer, isCorrect, item.querySelector('summary'));
  });
});

const burger = document.querySelector('.site-nav__burger');
const mobileMenu = document.getElementById('mobile-menu');
if (burger && mobileMenu) {
  const setMenu = open => {
    mobileMenu.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  };
  burger.addEventListener('click', () => setMenu(mobileMenu.hidden));
  mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1023) setMenu(false);
  });
}
