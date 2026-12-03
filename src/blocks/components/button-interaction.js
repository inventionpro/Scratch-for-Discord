import * as Blockly from 'blockly/core';
import { javascriptGenerator } from 'blockly/javascript';

const blockName = 'comp_button_interaction';
const blockData = {
  message0: '%{BKY_COMP_BUTTON_INTERACTION}',
  colour: '#1F53B5',
  args0: [
    {
      type: 'input_dummy'
    },
    {
      type: 'input_statement',
      name: 'STATEMENTS'
    }
  ],
  tooltip: '%{BKY_COMP_BUTTON_INTERACTION_TOOLTIP}'
};

Blockly.Blocks[blockName] = {
  init: function () {
    this.jsonInit(blockData);
  }
};

javascriptGenerator.forBlock[blockName] = (block) => {
  const statements = javascriptGenerator.statementToCode(block, 'STATEMENTS');
  return `s4d.client.on(Discord.Events.InteractionCreate, async (interaction) => {
  if (!interaction.isButton()) return;
${statements}
});`;
};
