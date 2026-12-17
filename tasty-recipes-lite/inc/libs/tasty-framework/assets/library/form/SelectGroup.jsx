import { __, sprintf } from '@wordpress/i18n';
import { FormField } from './FormField';
import { SelectInput } from './SelectInput';

const getGroupedSelectLabel = ( select, groupLabel, index, total ) =>
	select.label ??
	sprintf(
		// translators: 1: group label, 2: select position, 3: number of selects.
		__( '%1$s (%2$d of %3$d)', 'tasty' ),
		groupLabel,
		index + 1,
		total
	);

export const SelectGroup = ( {
	groupId,
	groupLabel,
	groupHelper = '',
	selects,
	onClick = () => {},
	...props
} ) => {
	return (
		<FormField
			id={ groupId }
			label={ groupLabel }
			helper={ groupHelper }
			className="tasty-select-group"
			onClick={ onClick }
			{...props}
		>
			{ selects.map( ( select, index ) => (
				<SelectInput
					id={ select.id }
					label={ getGroupedSelectLabel(
						select,
						groupLabel,
						index,
						selects.length
					) }
					name={ select.name }
					handleChange={ select.handleChange }
					disabled={ select.disabled }
					helper={ select.helper }
					isMulti={ select.isMulti }
					isSearchable={ select.isSearchable }
					isClearable={ select.isClearable }
					options={ select.options }
					key={ 'tasty-select-group-' + select.id }
					grouped={ true }
				/>
			) ) }
		</FormField>
	);
};
