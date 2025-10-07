// button-card.js - 弹出卡片组件

class PopupCard {
  constructor(buttonSelector, options = {}) {
    this.button = document.querySelector(buttonSelector);
    this.options = {
      cardContent: options.cardContent || '<p>请设置卡片内容</p>',
      onOpen: options.onOpen || null,
      onClose: options.onClose || null,
      closeOnOverlayClick: options.closeOnOverlayClick !== false
    };

    this.overlay = null;
    this.card = null;

    this.init();
  }

  init() {
    if (!this.button) {
      console.error('Button not found');
      return;
    }

    // 创建遮罩层和卡片
    this.createOverlay();

    // 绑定按钮点击事件
    this.button.addEventListener('click', () => this.open());
  }

  createOverlay() {
    // 创建遮罩层
    this.overlay = document.createElement('div');
    this.overlay.className = 'card-overlay';

    // 创建卡片
    this.card = document.createElement('div');
    this.card.className = 'popup-card';

    // 创建关闭按钮
    const closeBtn = document.createElement('button');
    closeBtn.className = 'card-close';
    closeBtn.innerHTML = '×';
    closeBtn.addEventListener('click', () => this.close());

    // 创建内容容器
    const content = document.createElement('div');
    content.className = 'card-content';
    content.innerHTML = this.options.cardContent;

    // 组装
    this.card.appendChild(closeBtn);
    this.card.appendChild(content);
    this.overlay.appendChild(this.card);
    document.body.appendChild(this.overlay);

    // 点击遮罩层关闭
    if (this.options.closeOnOverlayClick) {
      this.overlay.addEventListener('click', (e) => {
        if (e.target === this.overlay) {
          this.close();
        }
      });
    }

    // ESC 键关闭
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.overlay.classList.contains('active')) {
        this.close();
      }
    });
  }

  open() {
    this.overlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // 防止背景滚动

    if (typeof this.options.onOpen === 'function') {
      this.options.onOpen();
    }
  }

  close() {
    this.overlay.classList.remove('active');
    document.body.style.overflow = ''; // 恢复滚动

    if (typeof this.options.onClose === 'function') {
      this.options.onClose();
    }
  }

  // 更新卡片内容
  updateContent(newContent) {
    const contentDiv = this.card.querySelector('.card-content');
    if (contentDiv) {
      contentDiv.innerHTML = newContent;
    }
  }

  // 销毁组件
  destroy() {
    if (this.overlay) {
      this.overlay.remove();
    }
    document.body.style.overflow = '';
  }
}