sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"robotics/alconfig/model/test/integration/pages/ZRB_C_CONFIG_AL_TPList.gen",
	"robotics/alconfig/model/test/integration/pages/ZRB_C_CONFIG_AL_TPObjectPage.gen"
], function (JourneyRunner, ZRB_C_CONFIG_AL_TPListGenerated, ZRB_C_CONFIG_AL_TPObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('robotics/alconfig/model') + '/test/flpSandbox.html#roboticsalconfigmodel-tile',
        pages: {
			onTheZRB_C_CONFIG_AL_TPListGenerated: ZRB_C_CONFIG_AL_TPListGenerated,
			onTheZRB_C_CONFIG_AL_TPObjectPageGenerated: ZRB_C_CONFIG_AL_TPObjectPageGenerated
        },
        async: true
    });

    return runner;
});

