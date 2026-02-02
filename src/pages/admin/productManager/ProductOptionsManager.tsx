import { INITIAL_FORM_STATE } from '../../../utils';
import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import AddIcon from '@mui/icons-material/Add';
import { Text } from '../../../components/text';
import { Input } from '../../../components/input';
import { Button } from '../../../components/button';

export const ProductOptionsManager = ({ setProduct }) => {
  const [option, setOption] = useState([]);
  const [form, setForm] = useState(INITIAL_FORM_STATE);

  const clearProductVariants = () => {
    setProduct((prev) => ({ ...prev, variants: [] }));
  };

  const addNewOption = (optionName, optionValues) => {
    setOption((prev) => [...prev, { id: uuidv4(), optionName, optionValues }]);
  };

  const generateSingleOptionVariants = () => {
    const options = option[0].optionValues.map((valueObj) => ({
      id: uuidv4(),
      optionName: option[0].optionName,
      optionValue: valueObj.value,
      colorCode: valueObj.colorCode || null,
      variants: [],
    }));

    setProduct((prev) => ({ ...prev, options }));
  };

  const generateNestedVariants = () => {
    if (option.length < 2) return;

    const newOptions = option[0].optionValues.map((primaryValue) => ({
      id: uuidv4(),
      optionName: option[0].optionName,
      optionValue: primaryValue.value,
      colorCode: primaryValue.colorCode || null,
      variants: option[1].optionValues.map((secondaryValue) => ({
        id: uuidv4(),
        variantName: option[1].optionName,
        variantValue: secondaryValue.value,
        colorCode: secondaryValue.colorCode || null,
      })),
    }));

    setProduct((prev) => ({ ...prev, options: newOptions }));
  };

  const handleOptionValueChange = (index, newValue) => {
    const updatedValues = [...form.values];
    const updatedColorCodes = [...form.colorCodes];

    updatedValues[index] = newValue;

    if (index === updatedValues.length - 1 && newValue.trim()) {
      updatedValues.push('');
      updatedColorCodes.push('');
    }

    while (
      updatedValues.length > 1 &&
      !updatedValues[updatedValues.length - 1] &&
      !updatedValues[updatedValues.length - 2]
    ) {
      updatedValues.pop();
      updatedColorCodes.pop();
    }

    setForm({ ...form, values: updatedValues, colorCodes: updatedColorCodes });
  };

  const generateProductVariants = () => {
    if (option.length === 0) {
      clearProductVariants();
    } else if (option.length === 1) {
      generateSingleOptionVariants();
    } else {
      generateNestedVariants();
    }
  };

  useEffect(() => {
    generateProductVariants();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [option, setProduct]);

  const handleColorCodeChange = (index, colorCode) => {
    const updatedColorCodes = [...form.colorCodes];
    updatedColorCodes[index] = colorCode;
    setForm({ ...form, colorCodes: updatedColorCodes });
  };

  const handleSaveOption = () => {
    const optionName = form.name?.trim();
    const optionValues = form.values
      .map((value, index) => ({
        value: value.trim(),
        colorCode: form.colorCodes[index]?.trim() || '',
      }))
      .filter((item) => item.value);

    if (!optionName || !optionValues.length) {
      return alert('Enter option name and values');
    }

    if (form.editId) {
      updateExistingOption(form.editId, optionName, optionValues);
    } else {
      addNewOption(optionName, optionValues);
    }

    resetForm();
  };

  const updateExistingOption = (optionId, optionName, optionValues) => {
    setOption((prev) =>
      prev.map((option) =>
        option.id === optionId
          ? { ...option, optionName, optionValues }
          : option
      )
    );
  };

  const handleDeleteOption = (optionId) => {
    setOption((prev) => prev.filter((option) => option.id !== optionId));
    resetForm();
  };

  const handleEditOption = (option) => {
    setForm({
      show: false,
      name: option.optionName,
      values: [...option.optionValues.map((v) => v.value), ''],
      colorCodes: [...option.optionValues.map((v) => v.colorCode || ''), ''],
      editId: option.id,
    });
  };

  const handleCancelEdit = (optionId) => {
    if (form.editId === optionId) {
      resetForm();
    }
  };

  const resetForm = () => {
    setForm(INITIAL_FORM_STATE);
  };

  const showAddOptionForm = () => {
    setForm({ ...form, show: true });
  };

  const isColorOption = () => form.name.toLowerCase() === 'color';

  const renderEmptyState = () => (
    <div
      className='flex items-center gap-1 cursor-pointer'
      onClick={showAddOptionForm}
    >
      <div className='flex items-center justify-center w-4 h-4 text-xs border border-grey-text-2 text-grey-text-2 p-1 rounded-full'>
        <AddIcon fontSize='inherit' />
      </div>
      <Text
        text='Add an option like color or size'
        className='text-grey-text-2 cursor-pointer'
        size='text-sm'
        font='font-semibold'
      />
    </div>
  );

  const renderOptionsList = () => (
    <div className='flex flex-col px-3 py-2 gap-2'>
      {option.map((option) => (
        <div key={option.id}>
          {renderOptionSummary(option)}
          {form.editId === option.id && renderEditForm(option)}
        </div>
      ))}
      {form.show && renderNewOptionForm()}
    </div>
  );

  const renderOptionSummary = (option) => (
    <div
      className='flex flex-col cursor-pointer hover:bg-gray-50 p-2 rounded'
      onClick={() =>
        form.editId === option.id
          ? handleCancelEdit(option.id)
          : handleEditOption(option)
      }
    >
      <Text text={option.optionName} font='font-mono' className='capitalize' />
      <div className='flex items-center gap-2 mt-1'>
        {option.optionValues.map((valueObj, index) => (
          <span className='px-2 py-0.5 bg-gray rounded-lg' key={index}>
            <Text text={valueObj.value} size='text-sm' className='capitalize' />
          </span>
        ))}
      </div>
    </div>
  );

  const renderEditForm = (option) => (
    <div className='flex flex-col gap-3 p-3 bg-gray-50 rounded mt-2'>
      {renderOptionNameInput()}
      {renderOptionValuesInput()}
      <div className='flex justify-between'>
        <Button
          name='Delete'
          color='red'
          onClick={() => handleDeleteOption(option.id)}
        />
        <Button
          name='Save'
          color='white'
          bgColor='black'
          onClick={handleSaveOption}
        />
      </div>
    </div>
  );

  const renderNewOptionForm = () => (
    <div className='flex flex-col gap-3'>
      {renderOptionNameInput()}
      {renderOptionValuesInput()}
      <div className='flex justify-between'>
        <Button name='Cancel' color='red' onClick={resetForm} />
        <Button
          name='Done'
          color='white'
          bgColor='black'
          onClick={handleSaveOption}
        />
      </div>
    </div>
  );

  const renderOptionNameInput = () => (
    <div className='flex flex-col gap-1'>
      <Text
        text='Option Name'
        size='text-sm'
        font='font-semibold'
        className='text-grey-text-2'
      />
      <Input
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        placeholder='Option name'
      />
    </div>
  );

  const renderOptionValuesInput = () => (
    <div className='flex flex-col gap-1'>
      <Text
        text='Option Values'
        size='text-sm'
        font='font-semibold'
        className='text-grey-text-2'
      />
      {form.values.map((value, index) => (
        <div
          className={`flex ${form.editId ? 'w-full gap-3' : 'gap-5'}`}
          key={index}
        >
          <div className='flex-1'>
            <Input
              placeholder={`Value ${index + 1}`}
              value={value}
              onChange={(e) => handleOptionValueChange(index, e.target.value)}
            />
          </div>
          {isColorOption() && renderColorPicker(index)}
        </div>
      ))}
    </div>
  );

  const renderColorPicker = (index) => (
    <div className='md:flex-1 flex'>
      <div
        className={`flex w-8 h-8 rounded-full cursor-pointer relative border ${
          !form.editId ? 'mx-10' : ''
        }`}
        style={{
          backgroundColor: form.colorCodes[index] || '#000000',
        }}
      >
        <input
          type='color'
          value={form.colorCodes[index] || '#000000'}
          onChange={(e) => handleColorCodeChange(index, e.target.value)}
          className='absolute top-0 left-0 opacity-0 cursor-pointer w-full h-full'
        />
      </div>
    </div>
  );

  const renderAddAnotherOption = () => (
    <div className='flex p-3 cursor-pointer' onClick={showAddOptionForm}>
      <div className='flex items-center gap-1'>
        <div className='flex items-center justify-center w-4 h-4 text-xs border border-grey-text-2 text-grey-text-2 p-1 rounded-full'>
          <AddIcon fontSize='inherit' />
        </div>
        <Text
          text='Add another option'
          className='text-grey-text-2'
          size='text-sm'
          font='font-semibold'
        />
      </div>
    </div>
  );

  return (
    <>
      {!form.show && !option.length && renderEmptyState()}

      {(form.show || option.length > 0) && (
        <div className='border border-counter-border rounded-lg p-3'>
          <div className='divide-y divide-counter-border -m-3'>
            {renderOptionsList()}
            {renderAddAnotherOption()}
          </div>
        </div>
      )}
    </>
  );
};
