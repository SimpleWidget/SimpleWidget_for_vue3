<template>
  <div class="demo">
    <h2 style="text-align: center">SimpleWidget_for_vue3_DEV</h2>

    <h3>Button</h3>
    <SButton type="primary">Primary</SButton>
    <SButton type="success">Success</SButton>

    <h3>Layout</h3>
    <SLayout>
      <SBox padding="10" border>左侧</SBox>
      <SDivider direction="vertical" />
      <SBox padding="10" border>右侧</SBox>
    </SLayout>

    <h3>Space</h3>
    <SSpace>
      <SButton>按钮1</SButton>
      <SButton>按钮2</SButton>
      <SButton>按钮3</SButton>
    </SSpace>

    <h3>Divider</h3>
    <SDivider />
    <SBox padding="10">分割线下方内容</SBox>

    <h3>Link</h3>
    <SLink href="https://vuejs.org">Vue官网</SLink>
    <SLink type="success" href="#">成功链接</SLink>
    <SLink type="danger" disabled href="#">禁用链接</SLink>

    <h3>Alert</h3>
    <SAlert type="primary" title="这是标题">这是一条主要提示</SAlert>
    <SAlert type="success" title="成功" simple>操作成功！</SAlert>
    <SAlert type="danger" close>可关闭的危险提示</SAlert>

    <h3>Dialog</h3>
    <SButton type="primary" @click="dialogVisible = true">打开弹窗</SButton>
    <SDialog v-model:visible="dialogVisible" title="对话框标题" width="400">
      <p>这是对话框的内容区域</p>
      <template #footer>
        <SButton @click="dialogVisible = false">取消</SButton>
        <SButton type="primary" @click="dialogVisible = false">确定</SButton>
      </template>
    </SDialog>

    <h3>Message</h3>
    <SSpace>
      <SButton @click="showMessage({ message: '这是一条消息', type: 'default' })">默认消息</SButton>
      <SButton type="success" @click="showMessage({ message: '操作成功', type: 'success' })">成功消息</SButton>
      <SButton type="danger" @click="showMessage({ message: '操作失败', type: 'danger' })">失败消息</SButton>
      <SButton type="primary" @click="showMessage({ message: '警告消息', type: 'warning' })">警告消息</SButton>
    </SSpace>

    <h3>Notification</h3>
    <SSpace>
      <SButton @click="showNotification({ message: '这是一条通知', placement: 'top-right' })">右上角通知</SButton>
      <SButton type="success" @click="showNotification({ title: '成功', message: '操作成功！', type: 'success' })"
        >成功通知</SButton
      >
      <SButton type="danger" @click="showNotification({ title: '错误', message: '操作失败', type: 'danger' })">错误通知</SButton>
    </SSpace>

    <h3>ConfirmBox</h3>
    <SSpace>
      <SButton
        @click="showConfirmBox({ title: '确认删除', content: '确定要删除这条记录吗？', confirmText: '删除', cancelText: '取消' })"
        >删除确认</SButton
      >
    </SSpace>

    <h3>Badge</h3>
    <SSpace>
      <SBadge value="5" />
      <SBadge value="100" max="99" />
      <SBadge value="新" type="success" />
      <SBadge value="!" dot type="warning" />
    </SSpace>

    <h3>Tag</h3>
    <SSpace>
      <STag>标签一</STag>
      <STag type="success">成功标签</STag>
      <STag type="danger">危险标签</STag>
      <STag type="warning">警告标签</STag>
      <STag closable>可关闭标签</STag>
    </SSpace>

    <h3>Table</h3>
    <STable :data="tableData" :columns="tableColumns" border stripe hover select :num="true" />

    <h3>Select</h3>
    <SSpace direction="vertical" style="width: 300px">
      <SSelect v-model="selectValue" placeholder="请选择">
        <SOption value="1" label="选项一" />
        <SOption value="2" label="选项二" />
        <SOption value="3" label="选项三" />
        <SOption value="4" label="选项四" disabled />
      </SSelect>
      <SSelect v-model="selectValue2" placeholder="可搜索" filterable>
        <SOption value="1" label="北京" />
        <SOption value="2" label="上海" />
        <SOption value="3" label="广州" />
        <SOption value="4" label="深圳" />
      </SSelect>
      <SSelect v-model="selectValue3" placeholder="可清除" clearable>
        <SOption value="1" label="苹果" />
        <SOption value="2" label="香蕉" />
        <SOption value="3" label="橘子" />
      </SSelect>
    </SSpace>

    <h3>Card</h3>
    <SSpace>
      <SCard title="卡片标题" style="width: 300px">
        <div>卡片内容区域</div>
      </SCard>
      <SCard title="圆角卡片" round style="width: 300px">
        <div>圆角卡片内容</div>
      </SCard>
      <SCard title="带阴影" shadow="always" style="width: 300px">
        <div>始终带阴影的卡片</div>
      </SCard>
    </SSpace>

    <h3>Image</h3>
    <SSpace>
      <SImage src="https://vuejs.org/images/logo.png" alt="Vue Logo" :width="100" :height="100" />
      <SImage src="https://invalid-url.test" alt="加载失败" :width="100" :height="100" fit="contain" />
    </SSpace>

    <h3>Avatar</h3>
    <SSpace>
      <SAvatar src="https://vuejs.org/images/logo.png" alt="Vue" />
      <SAvatar text="U" size="large" />
      <SAvatar text="M" size="small" round />
      <SAvatar src="https://invalid.test" alt="失败" />
    </SSpace>

    <h3>Progress</h3>
    <SSpace direction="vertical" style="width: 300px">
      <SProgress :percentage="30" />
      <SProgress :percentage="60" type="success" />
      <SProgress :percentage="80" type="danger" :height="20" />
      <SProgress :percentage="50" stripe :height="10" />
    </SSpace>

    <h3>Empty</h3>
    <SSpace direction="vertical">
      <SEmpty content="暂无数据" />
      <SEmpty content="加载中..." />
    </SSpace>

    <h3>Pagination</h3>
    <SSpace direction="vertical">
      <SPagination :total="100" :current="1" :page-size="10" />
    </SSpace>

    <h3>Tabs</h3>
    <STabs>
      <template #header>
        <STabsItem label="标签1" :name="1" />
        <STabsItem label="标签2" :name="2" />
        <STabsItem label="标签3" :name="3" />
      </template>
      <div>内容 1</div>
      <div>内容 2</div>
      <div>内容 3</div>
    </STabs>

    <h3>Breadcrumb</h3>
    <SBreadcrumb>
      <SBreadcrumbItem to="/">首页</SBreadcrumbItem>
      <SBreadcrumbItem to="/category">分类</SBreadcrumbItem>
      <SBreadcrumbItem>详情</SBreadcrumbItem>
    </SBreadcrumb>

    <h3>Dropdown</h3>
    <SDropdown>
      <template #trigger>
        <SButton>下拉菜单</SButton>
      </template>
      <SDropdownItem>选项 1</SDropdownItem>
      <SDropdownItem>选项 2</SDropdownItem>
      <SDropdownItem disabled>禁用选项</SDropdownItem>
    </SDropdown>

    <h3>Steps</h3>
    <SSteps>
      <SStepsItem title="步骤 1" description="选择商品" status="finish" />
      <SStepsItem title="步骤 2" description="填写订单" status="active" />
      <SStepsItem title="步骤 3" description="支付订单" status="wait" />
    </SSteps>

    <h3>DatePicker</h3>
    <SSpace>
      <SDatePicker />
    </SSpace>

    <h3>Upload</h3>
    <SSpace>
      <SUpload />
    </SSpace>

    <h3>CountDown</h3>
    <SSpace>
      <SCountDown :time="10000" format="HH:mm:ss" />
    </SSpace>

    <h3>Watermark</h3>
    <SWatermark text="SimpleWidget">
      <div style="padding: 20px; background: #f5f5f5">水印内容区域</div>
    </SWatermark>

    <h3>Form</h3>
    <SForm>
      <SFormItem label="用户名">
        <SInput placeholder="请输入用户名" />
      </SFormItem>
      <SFormItem label="密码">
        <SInput type="password" placeholder="请输入密码" />
      </SFormItem>
    </SForm>

    <h3>Icon</h3>
    <SSpace>
      <SIcon name="close" />
      <SIcon name="search" />
      <SIcon name="arrow-down" />
      <SIcon name="success" />
      <SIcon name="warning" />
    </SSpace>

    <h3>Radio</h3>
    <SSpace direction="vertical">
      <SRadio v-model="radioValue" label="1">选项一</SRadio>
      <SRadio v-model="radioValue" label="2">选项二</SRadio>
      <SRadioGroup v-model="radioGroupValue">
        <SRadio label="a">分组 A</SRadio>
        <SRadio label="b">分组 B</SRadio>
        <SRadio label="c" disabled>禁用</SRadio>
      </SRadioGroup>
    </SSpace>

    <h3>CheckboxGroup</h3>
    <SCheckboxGroup v-model="checkboxGroupValue">
      <SCheckbox label="apple">苹果</SCheckbox>
      <SCheckbox label="banana">香蕉</SCheckbox>
      <SCheckbox label="orange">橘子</SCheckbox>
    </SCheckboxGroup>

    <h3>Loading</h3>
    <SSpace>
      <SLoading visible text="加载中..." />
    </SSpace>

    <h3>Skeleton</h3>
    <SSpace direction="vertical" style="width: 300px">
      <SSkeleton :lines="3" />
      <SSkeleton variant="circular" :width="40" :height="40" />
    </SSpace>

    <h3>Ripple</h3>
    <SRipple style="padding: 12px 24px; background: #f5f5f5; border-radius: 4px">
      <SButton type="primary">点击看看水波纹</SButton>
    </SRipple>

    <h3>Tooltip</h3>
    <STooltip content="这是提示内容" position="top">
      <SButton>鼠标悬停</SButton>
    </STooltip>

    <h3>Menu</h3>
    <SMenu mode="horizontal" :default-active="1">
      <SMenuItem index="1">菜单一</SMenuItem>
      <SMenuItem index="2">菜单二</SMenuItem>
      <SMenuItem index="3" disabled>禁用</SMenuItem>
    </SMenu>

    <h3>Tree</h3>
    <STree :data="treeData" show-checkbox default-expand-all style="width: 300px" />

    <h3>Calendar</h3>
    <SCalendar />

    <h3>ImagePreview</h3>
    <SImagePreview src="https://vuejs.org/images/logo.png" />

    <h3>InfiniteScrolling</h3>
    <SInfiniteScrolling style="height: 200px; border: 1px solid #eee">
      <div v-for="item in infiniteList" :key="item" style="padding: 12px; border-bottom: 1px solid #eee">第 {{ item }} 行</div>
      <template #loading>
        <span>加载中...</span>
      </template>
    </SInfiniteScrolling>

    <h3>Message</h3>
    <SMessage message="这是一条普通消息" type="default" />
    <SMessage message="这是一条成功消息" type="success" />

    <h3>Notification</h3>
    <SNotification title="通知标题" message="这是一条通知内容" type="primary" />

    <h3>ConfirmBox</h3>
    <SConfirmBox :show="confirmVisible" title="确认操作" content="确定要继续吗？" @update:show="confirmVisible = $event" />

    <h3>BackTop</h3>
    <p>滚动页面可以看到右下角的回到顶部按钮</p>

    <h3>Form Components</h3>
    <SSpace direction="vertical">
      <SInput v-model="inputValue" placeholder="输入框" />
      <STextarea v-model="textareaValue" placeholder="文本域" :rows="2" />
      <SInputNumber v-model="numValue" :min="0" :max="100" />
      <SSlider v-model="sliderValue" style="width: 200px" />
      <SCheckbox v-model="checked">同意协议</SCheckbox>
      <SSwitch v-model="switchValue" />
    </SSpace>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

const inputValue = ref('');
const textareaValue = ref('');
const numValue = ref(0);
const sliderValue = ref(50);
const checked = ref(false);
const switchValue = ref(false);
const dialogVisible = ref(false);
const selectValue = ref('');
const selectValue2 = ref('');
const selectValue3 = ref('');
const radioValue = ref('1');
const radioGroupValue = ref('a');
const checkboxGroupValue = ref<string[]>(['apple']);
const confirmVisible = ref(false);
const infiniteList = ref<number[]>(Array.from({ length: 20 }, (_, i) => i + 1));

const showMessage = (options: any) => {
  (window as any).showMessage(options);
};
const showNotification = (options: any) => {
  (window as any).showNotification(options);
};
const showConfirmBox = (options: any) => {
  (window as any).showConfirmBox(options);
};

const tableData = [
  { name: '张三', age: 25, city: '北京' },
  { name: '李四', age: 30, city: '上海' },
  { name: '王五', age: 28, city: '广州' },
];

const treeData = [
  {
    label: '一级目录',
    children: [{ label: '二级目录 1' }, { label: '二级目录 2', children: [{ label: '三级目录' }] }],
  },
  { label: '另一个一级目录' },
];

const tableColumns = [
  { key: 'name', title: '姓名', width: 120 },
  { key: 'age', title: '年龄', width: 100 },
  { key: 'city', title: '城市', width: 150 },
];
</script>

<style lang="scss" scoped>
.demo {
  padding: 20px;
}
h3 {
  margin: 16px 0 8px;
}
</style>
