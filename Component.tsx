import type { FC } from "react";
import { DivKit } from '@divkitframework/react';
import { createGlobalVariablesController, createVariable } from "@divkitframework/divkit/client-hydratable";

const json = {
    card: {
        log_id: 'test',
        states: [{
            state_id: 0,
            div: {
                type: 'text',
                text: '@{getIntegerFromDict(store, \'external\')}'
            }
        }]
    }
};

const controller = createGlobalVariablesController();
const store = createVariable('store', 'dict', {
    external: 2
});
controller.setVariable(store);

export const Component: FC = () => {
    return <DivKit id="smth" json={json} globalVariablesController={controller} />;
};
