const zhTW = {
  shop: { title: '精品商店' },
  cart: {
    button: '購物車',
    title: '購物車',
    close: '關閉購物車',
    empty: '購物車是空的',
    total: '總計',
    checkout: '結帳',
    processing: '處理中...',
    checkoutSuccess: '結帳成功！感謝您的購買。',
    checkoutError: '結帳失敗，請稍後再試。',
    decrease: '減少數量',
    increase: '增加數量',
    remove: '移除商品',
    removeTitle: '移除商品？',
    removeMessage: '確定要將「{name}」從購物車移除嗎？',
    checkoutTitle: '確認結帳',
    checkoutMessage: '共 {count} 件商品，總計 {total}。確定要結帳嗎？',
    added: '已將 {quantity} 件「{name}」加入購物車',
    viewCart: '查看購物車',
    totalQuantity: '商品數量',
    subtotal: '小計',
    quantity: '數量',
  },
  products: {
    loading: '載入中...',
    loadError: '商品載入失敗。',
    retry: '重試',
    addToCart: '加入購物車',
    image: '圖片',
    earphones: '無線藍牙耳機',
    smartwatch: '智慧手錶',
    powerbank: '便攜式充電器',
    mouse: '無線滑鼠',
    keyboard: '機械鍵盤',
    webcam: '網路攝影機',
    usb: 'USB隨身碟',
    speaker: '桌面擴音器',
  },
  language: { label: '語言' },
  dialog: {
    confirm: '確定',
    cancel: '取消',
  },
  notification: {
    dismiss: '關閉通知',
  },
  search: {
    label: '搜尋商品',
    placeholder: '搜尋商品名稱...',
    clear: '清除搜尋',
    noResults: '找不到符合「{query}」的商品。',
    resultCount: '找到 {count} 件商品',
  },
};

export default zhTW;

type DeepStringRecord<T> = { [K in keyof T]: T[K] extends string ? string : DeepStringRecord<T[K]> };

/** Every locale must provide the same keys as the base (zh-TW) dictionary. */
export type Dictionary = DeepStringRecord<typeof zhTW>;
