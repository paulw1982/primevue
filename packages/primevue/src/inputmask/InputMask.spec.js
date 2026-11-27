import { mount } from '@vue/test-utils';
import InputMask from './InputMask.vue';

describe('InputMask.vue', () => {
    it('should exist', async () => {
        const wrapper = mount(InputMask, {
            props: {
                modelValue: null,
                mask: '99-999999',
                placeholder: '99-999999'
            }
        });

        expect(wrapper.find('.p-inputmask.p-component').exists()).toBe(true);
        expect(wrapper.find('.p-inputmask.p-component').attributes().placeholder).toBe('99-999999');

        const event = { target: { value: '1' } };

        await wrapper.vm.onInput(event);

        expect(wrapper.emitted()['update:modelValue'][0]).toEqual(['1']);
    });

    it('keydown event', async () => {
        const wrapper = mount(InputMask, {
            props: {
                modelValue: null,
                mask: '99/99/9999'
            }
        });

        const event = { target: { value: '1' } };

        await wrapper.vm.onKeyDown(event);

        expect(wrapper.emitted().keydown[0]).toEqual([event]);
    });

    it('should clear buffer and not emit stale unmasked value when modelValue is reset to null or empty string', async () => {
        const wrapper = mount(InputMask, {
            props: {
                modelValue: '',
                mask: '99-999',
                unmask: true
            }
        });

        const input = wrapper.find('input');

        input.element.value = '12345';
        await input.trigger('input');
        expect(wrapper.emitted()['update:modelValue'].at(-1)).toEqual(['12345']);

        await wrapper.setProps({ modelValue: null });
        await new Promise((resolve) => setTimeout(resolve, 30));

        expect(input.element.value).toBe('');
        expect(wrapper.emitted()['update:modelValue'].at(-1)).toEqual(['']);

        input.element.value = '67890';
        await input.trigger('input');
        expect(wrapper.emitted()['update:modelValue'].at(-1)).toEqual(['67890']);

        await wrapper.setProps({ modelValue: '' });
        await new Promise((resolve) => setTimeout(resolve, 30));

        expect(input.element.value).toBe('');
        expect(wrapper.emitted()['update:modelValue'].at(-1)).toEqual(['']);
    });
});
