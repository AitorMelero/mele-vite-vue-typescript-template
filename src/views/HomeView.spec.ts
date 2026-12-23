import { beforeEach, describe, expect, it } from 'vitest';

import { createPinia, setActivePinia } from 'pinia';

import HomeView from '@/views/HomeView.vue';
import { mount } from '@vue/test-utils';

describe('HomeView', () => {
    beforeEach(() => {
        setActivePinia(createPinia());
    });

    it('muestra el contador inicial', () => {
        const wrapper = mount(HomeView);
        expect(wrapper.get('button').text()).toContain('Contador: 0 (doble: 0)');
    });

    it('incrementa el contador al pulsar el botón', async () => {
        const wrapper = mount(HomeView);
        await wrapper.get('button').trigger('click');
        expect(wrapper.get('button').text()).toContain('Contador: 1 (doble: 2)');
    });
});
